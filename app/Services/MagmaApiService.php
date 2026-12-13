<?php

namespace App\Services;

use App\Models\ActivityReport;
use App\Models\SyncLog;
use App\Models\Volcano;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class MagmaApiService
{
    private const CACHE_TTL = 3600; // 1 hour for detail and report responses
    private const REQUEST_TIMEOUT = 30; // 30 seconds timeout for slower MAGMA responses
    private const MIN_REQUEST_INTERVAL = 3; // Minimum 3 seconds between requests (compliance)
    
    private MagmaAuthService $authService;
    private string $baseUrl;
    private static ?float $lastRequestTime = null;

    public function __construct(MagmaAuthService $authService)
    {
        $this->authService = $authService;
        $this->baseUrl = config('magma.api.base_url');
    }

    /**
     * Get all volcanoes with fallback mechanism
     * Priority: Live API → Cache → Historical Database
     * 
     * @return array
     */
    public function getVolcanoes(): array
    {
        // CORRECT ENDPOINT from MAGMA API documentation
        $endpoint = '/api/v2/volcano/list';
        $cacheKey = 'magma_volcanoes';

        $cachedData = Cache::get($cacheKey);
        if ($cachedData !== null) {
            Log::info('MAGMA API: Using cached data for volcanoes');
            return $cachedData;
        }
        
        // Try live API first
        $liveData = $this->fetchFromApi($endpoint);
        if ($liveData !== null) {
            Cache::put($cacheKey, $liveData, (int) config('magma.cache.data_ttl', self::CACHE_TTL));
            $this->syncVolcanoesToDatabase($liveData);
            return $liveData;
        }

        Log::warning('MAGMA API: Live API failed, trying cache');

        // Fallback to cache
        $cachedData = Cache::get($cacheKey);
        if ($cachedData !== null) {
            Log::info('MAGMA API: Using cached data for volcanoes');
            return $cachedData;
        }

        Log::warning('MAGMA API: Cache miss, using historical database');

        // Fallback to historical database
        return $this->getVolcanoesFromDatabase();
    }

    /**
     * Get volcano activity reports with fallback mechanism
     * 
     * @param string $volcanoCode
     * @return array
     */
    public function getVolcanoReports(string $volcanoCode): array
    {
        $endpoint = "/api/gunungapi/{$volcanoCode}";
        $cacheKey = "magma_volcano_{$volcanoCode}_reports";
        
        // Try live API first
        $liveData = $this->fetchFromApi($endpoint);
        if ($liveData !== null) {
            Cache::put($cacheKey, $liveData, self::CACHE_TTL);
            $this->syncReportsToDatabase($volcanoCode, $liveData);
            return $liveData;
        }

        Log::warning("MAGMA API: Live API failed for volcano {$volcanoCode}, trying cache");

        // Fallback to cache
        $cachedData = Cache::get($cacheKey);
        if ($cachedData !== null) {
            Log::info("MAGMA API: Using cached data for volcano {$volcanoCode}");
            return $cachedData;
        }

        Log::warning("MAGMA API: Cache miss for volcano {$volcanoCode}, using historical database");

        // Fallback to historical database
        return $this->getReportsFromDatabase($volcanoCode);
    }

    /**
     * Fetch data from MAGMA API with authentication
     * 
     * @param string $endpoint
     * @return array|null
     */
    private function fetchFromApi(string $endpoint): ?array
    {
        try {
            // Enforce minimum request interval (compliance: no polling < 3 seconds)
            $this->enforceRateLimit();

            $token = $this->authService->getToken();
            if (!$token) {
                Log::error('MAGMA API: No valid token available');
                $this->logSync($endpoint, 'failed', 0, 'No valid token', 0);
                return null;
            }

            $startTime = microtime(true);
            
            $response = Http::timeout(self::REQUEST_TIMEOUT)
                ->withToken($token)
                ->get($this->baseUrl . $endpoint);

            $responseTime = (int) ((microtime(true) - $startTime) * 1000);

            if ($response->successful()) {
                $data = $response->json();
                $recordCount = is_array($data) ? count($data) : 1;
                
                $this->logSync($endpoint, 'success', $responseTime, null, $recordCount);
                
                Log::info("MAGMA API: Successful request to {$endpoint}", [
                    'response_time' => $responseTime . 'ms',
                    'records' => $recordCount
                ]);
                
                return $data;
            }

            Log::error("MAGMA API: Request failed", [
                'endpoint' => $endpoint,
                'status' => $response->status(),
                'body' => $response->body()
            ]);

            $this->logSync($endpoint, 'failed', $responseTime, 'HTTP ' . $response->status(), 0);
            return null;

        } catch (\Exception $e) {
            Log::error("MAGMA API: Exception during request", [
                'endpoint' => $endpoint,
                'error' => $e->getMessage()
            ]);

            $this->logSync($endpoint, 'failed', 0, $e->getMessage(), 0);
            return null;
        }
    }

    /**
     * Enforce minimum 3 second interval between requests (compliance)
     * 
     * @return void
     */
    private function enforceRateLimit(): void
    {
        if (self::$lastRequestTime !== null) {
            $elapsed = microtime(true) - self::$lastRequestTime;
            if ($elapsed < self::MIN_REQUEST_INTERVAL) {
                $sleepTime = (int) ((self::MIN_REQUEST_INTERVAL - $elapsed) * 1000000);
                usleep($sleepTime);
            }
        }
        
        self::$lastRequestTime = microtime(true);
    }

    /**
     * Sync volcanoes data to database
     * Maps MAGMA API v2 field names to our database schema
     * 
     * @param array $volcanoes
     * @return void
     */
    private function syncVolcanoesToDatabase(array $volcanoes): void
    {
        try {
            $now = now()->toDateTimeString();
            $rows = [];

            foreach ($volcanoes as $volcanoData) {
                $code = $volcanoData['ga_code'] ?? null;
                if (!$code) {
                    continue;
                }

                $level = (int) ($volcanoData['ga_status'] ?? 1);
                $rows[] = [
                    'code' => $code,
                    'name' => $volcanoData['ga_nama_gapi'] ?? 'Unknown',
                    'province' => $volcanoData['ga_prov_gapi'] ?? null,
                    'regency' => $volcanoData['ga_kab_gapi'] ?? $volcanoData['ga_kab_kopi'] ?? null,
                    'latitude' => $volcanoData['ga_lat_gapi'] ?? null,
                    'longitude' => $volcanoData['ga_lon_gapi'] ?? null,
                    'elevation_m' => $volcanoData['ga_elev_gapi'] ?? null,
                    'current_level' => $level,
                    'level_name' => $this->mapLevelToName($level),
                    'metadata' => json_encode($volcanoData, JSON_THROW_ON_ERROR),
                    'last_synced_at' => $now,
                    'created_at' => $now,
                    'updated_at' => $now,
                ];
            }

            if ($rows !== []) {
                Volcano::upsert($rows, ['code'], [
                    'name',
                    'province',
                    'regency',
                    'latitude',
                    'longitude',
                    'elevation_m',
                    'current_level',
                    'level_name',
                    'metadata',
                    'last_synced_at',
                    'updated_at',
                ]);
            }
            
            Log::info('MAGMA API: Synced ' . count($rows) . ' volcanoes to database');
        } catch (\Exception $e) {
            Log::error('MAGMA API: Failed to sync volcanoes to database', [
                'error' => $e->getMessage()
            ]);
        }
    }
    
    /**
     * Map numeric status level to level name
     * 
     * @param int $level
     * @return string
     */
    private function mapLevelToName(int $level): string
    {
        return match($level) {
            4 => 'Awas',
            3 => 'Siaga',
            2 => 'Waspada',
            1 => 'Normal',
            default => 'Normal'
        };
    }

    /**
     * Sync activity reports to database
     * 
     * @param string $volcanoCode
     * @param array $reports
     * @return void
     */
    private function syncReportsToDatabase(string $volcanoCode, array $reports): void
    {
        try {
            $volcano = Volcano::where('code', $volcanoCode)->first();
            if (!$volcano) {
                Log::warning("MAGMA API: Volcano {$volcanoCode} not found in database");
                return;
            }

            foreach ($reports as $reportData) {
                ActivityReport::updateOrCreate(
                    [
                        'volcano_code' => $volcanoCode,
                        'notice_number' => $reportData['nomor_var'] ?? null,
                    ],
                    [
                        'report_date' => isset($reportData['tanggal']) ? now()->parse($reportData['tanggal']) : now(),
                        'status_level' => $reportData['level'] ?? 1,
                        'visual_description' => $reportData['pengamatan_visual'] ?? null,
                        'climate_description' => $reportData['cuaca'] ?? null,
                        'seismic_data' => $reportData['kegempaan'] ?? null,
                        'recommendation' => $reportData['rekomendasi'] ?? null,
                        'photo_url' => $reportData['foto_url'] ?? null,
                        'source_url' => $reportData['source_url'] ?? null,
                        'raw_data' => $reportData,
                    ]
                );
            }
            
            Log::info("MAGMA API: Synced " . count($reports) . " reports for volcano {$volcanoCode}");
        } catch (\Exception $e) {
            Log::error('MAGMA API: Failed to sync reports to database', [
                'volcano_code' => $volcanoCode,
                'error' => $e->getMessage()
            ]);
        }
    }

    /**
     * Get volcanoes from historical database
     * Maps our database schema to API-like response format
     * 
     * @return array
     */
    private function getVolcanoesFromDatabase(): array
    {
        return Volcano::all()->map(fn($v) => [
            'ga_code' => $v->code,
            'ga_nama_gapi' => $v->name,
            'ga_prov_gapi' => $v->province,
            'ga_kab_kopi' => $v->regency,
            'ga_lat_gapi' => $v->latitude,
            'ga_lon_gapi' => $v->longitude,
            'ga_elev_gapi' => $v->elevation_m,
            'ga_status' => $v->current_level,
            'level_name' => $v->level_name,
            'level_since' => $v->level_since?->toDateTimeString(),
            'latest_summary' => $v->latest_summary,
            'pos_pga' => $v->pos_pga_name,
            'pos_kontak' => $v->pos_pga_contact,
            'source' => 'historical_database',
        ])->toArray();
    }

    /**
     * Get reports from historical database
     * 
     * @param string $volcanoCode
     * @return array
     */
    private function getReportsFromDatabase(string $volcanoCode): array
    {
        $volcano = Volcano::where('code', $volcanoCode)->first();
        if (!$volcano) {
            return [];
        }

        return $volcano->activityReports->map(fn($r) => [
            'nomor_var' => $r->notice_number,
            'tanggal' => $r->report_date->toDateString(),
            'level' => $r->status_level,
            'status' => $r->level_name,
            'pengamatan_visual' => $r->visual_description,
            'cuaca' => $r->climate_description,
            'kegempaan' => $r->seismic_description,
            'rekomendasi' => $r->recommendation,
            'foto_url' => $r->photo_url,
            'source_url' => $r->source_url,
            'source' => 'historical_database',
        ])->toArray();
    }

    /**
     * Log sync operation to database
     * 
     * @param string $endpoint
     * @param string $status
     * @param int $responseTime
     * @param string|null $errorMessage
     * @param int $recordsSynced
     * @return void
     */
    private function logSync(string $endpoint, string $status, int $responseTime, ?string $errorMessage, int $recordsSynced): void
    {
        try {
            SyncLog::create([
                'endpoint' => $endpoint,
                'status' => $status,
                'records_fetched' => $recordsSynced,
                'records_updated' => $recordsSynced,
                'error_message' => $errorMessage,
                'response_time_ms' => $responseTime,
                'data_source' => 'live',
            ]);
        } catch (\Exception $e) {
            Log::error('MAGMA API: Failed to log sync operation', [
                'error' => $e->getMessage()
            ]);
        }
    }
}

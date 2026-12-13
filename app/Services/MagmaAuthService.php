<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class MagmaAuthService
{
    private const TOKEN_CACHE_KEY = 'magma_api_token';
    private const TOKEN_CACHE_DURATION = 55 * 60; // 55 minutes (rule: 1 login per hour)
    
    private string $baseUrl;
    private ?string $appId;
    private ?string $secretKey;

    public function __construct()
    {
        $this->baseUrl = (string) config('magma.api.base_url');
        $this->appId = config('magma.api.app_id');
        $this->secretKey = config('magma.api.secret_key');
    }

    /**
     * Get valid token (from cache or fresh login)
     * 
     * @return string|null
     */
    public function getToken(): ?string
    {
        // Try to get cached token first
        $token = Cache::get(self::TOKEN_CACHE_KEY);
        
        if ($token) {
            Log::info('MAGMA Auth: Using cached token');
            return $token;
        }

        // If no cached token, perform login
        return $this->login();
    }

    /**
     * Perform login to MAGMA API and cache the token
     * 
     * @return string|null
     */
    public function login(): ?string
    {
        try {
            if (!$this->appId || !$this->secretKey) {
                Log::warning('MAGMA Auth: App credentials are not configured');
                return null;
            }

            Log::info('MAGMA Auth: Attempting login', [
                'app_id' => $this->appId,
                'endpoint' => $this->baseUrl . '/api/login/stakeholder'
            ]);

            $query = http_build_query([
                'app_id' => $this->appId,
                'secret_key' => $this->secretKey,
            ]);

            $response = Http::timeout(10)
                ->post($this->baseUrl . '/api/login/stakeholder?' . $query);

            if ($response->successful()) {
                $data = $response->json();
                
                // Check if token exists in response
                if (isset($data['token'])) {
                    $token = $data['token'];
                    
                    // Cache token for 55 minutes (compliance: max 1 login per hour)
                    Cache::put(self::TOKEN_CACHE_KEY, $token, self::TOKEN_CACHE_DURATION);
                    
                    Log::info('MAGMA Auth: Login successful, token cached');
                    return $token;
                }

                Log::error('MAGMA Auth: No token in response', ['response' => $data]);
                return null;
            }

            Log::error('MAGMA Auth: Login failed', [
                'status' => $response->status(),
                'body' => $response->body()
            ]);
            return null;

        } catch (\Exception $e) {
            Log::error('MAGMA Auth: Exception during login', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return null;
        }
    }

    /**
     * Clear cached token (for testing or manual refresh)
     * 
     * @return void
     */
    public function clearToken(): void
    {
        Cache::forget(self::TOKEN_CACHE_KEY);
        Log::info('MAGMA Auth: Token cache cleared');
    }

    /**
     * Check if we have a valid cached token
     * 
     * @return bool
     */
    public function hasValidToken(): bool
    {
        return Cache::has(self::TOKEN_CACHE_KEY);
    }

    /**
     * Get remaining cache time in seconds
     * 
     * @return int|null
     */
    public function getTokenTTL(): ?int
    {
        if (!$this->hasValidToken()) {
            return null;
        }

        // Calculate remaining time (approximation)
        // Laravel Cache doesn't expose TTL directly, so we return max duration
        return self::TOKEN_CACHE_DURATION;
    }
}

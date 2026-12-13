<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Volcano;
use App\Services\MagmaApiService;
use Illuminate\Http\JsonResponse;

class VolcanoController extends Controller
{
    private MagmaApiService $magmaApiService;

    public function __construct(MagmaApiService $magmaApiService)
    {
        $this->magmaApiService = $magmaApiService;
    }

    /**
     * Get all volcanoes
     * 
     * GET /api/volcanoes
     * 
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        try {
            $volcanoes = $this->magmaApiService->getVolcanoes();
            
            return response()->json([
                'success' => true,
                'message' => 'Data gunungapi berhasil diambil',
                'data' => $volcanoes,
                'count' => count($volcanoes),
                'timestamp' => now()->toIso8601String(),
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil data gunungapi',
                'error' => $e->getMessage(),
                'timestamp' => now()->toIso8601String(),
            ], 500);
        }
    }

    /**
     * Get volcano by code
     * 
     * GET /api/volcanoes/{code}
     * 
     * @param string $code
     * @return JsonResponse
     */
    public function show(string $code): JsonResponse
    {
        try {
            // Try to get from database first for quick response
            $volcano = Volcano::where('code', $code)->first();
            
            if (!$volcano) {
                return response()->json([
                    'success' => false,
                    'message' => 'Gunungapi tidak ditemukan',
                    'code' => $code,
                    'timestamp' => now()->toIso8601String(),
                ], 404);
            }

            return response()->json([
                'success' => true,
                'message' => 'Data gunungapi berhasil diambil',
                'data' => [
                    'kode' => $volcano->code,
                    'nama' => $volcano->name,
                    'provinsi' => $volcano->province,
                    'kabupaten' => $volcano->regency,
                    'latitude' => $volcano->latitude,
                    'longitude' => $volcano->longitude,
                    'elevasi' => $volcano->elevation_m,
                    'level' => $volcano->current_level,
                    'status' => $volcano->level_name,
                    'level_color' => $volcano->level_color,
                    'level_sejak' => $volcano->level_since?->toDateTimeString(),
                    'ringkasan' => $volcano->latest_summary,
                    'pos_pga' => $volcano->pos_pga_name,
                    'pos_kontak' => $volcano->pos_pga_contact,
                    'updated_at' => $volcano->updated_at->toIso8601String(),
                ],
                'timestamp' => now()->toIso8601String(),
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil data gunungapi',
                'error' => $e->getMessage(),
                'timestamp' => now()->toIso8601String(),
            ], 500);
        }
    }

    /**
     * Get volcano activity reports
     * 
     * GET /api/volcanoes/{code}/reports
     * 
     * @param string $code
     * @return JsonResponse
     */
    public function reports(string $code): JsonResponse
    {
        try {
            // Check if volcano exists
            $volcano = Volcano::where('code', $code)->first();
            
            if (!$volcano) {
                return response()->json([
                    'success' => false,
                    'message' => 'Gunungapi tidak ditemukan',
                    'code' => $code,
                    'timestamp' => now()->toIso8601String(),
                ], 404);
            }

            // Get reports with fallback mechanism
            $reports = $this->magmaApiService->getVolcanoReports($code);
            
            return response()->json([
                'success' => true,
                'message' => 'Laporan aktivitas gunungapi berhasil diambil',
                'volcano' => [
                    'code' => $volcano->code,
                    'name' => $volcano->name,
                    'level' => $volcano->current_level,
                    'status' => $volcano->level_name,
                ],
                'data' => $reports,
                'count' => count($reports),
                'timestamp' => now()->toIso8601String(),
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil laporan aktivitas gunungapi',
                'error' => $e->getMessage(),
                'timestamp' => now()->toIso8601String(),
            ], 500);
        }
    }

    /**
     * Get volcanoes by alert level
     * 
     * GET /api/volcanoes/level/{level}
     * 
     * @param int $level
     * @return JsonResponse
     */
    public function byLevel(int $level): JsonResponse
    {
        try {
            if ($level < 1 || $level > 4) {
                return response()->json([
                    'success' => false,
                    'message' => 'Level tidak valid. Gunakan 1-4',
                    'timestamp' => now()->toIso8601String(),
                ], 400);
            }

            $volcanoes = Volcano::byLevel($level)
                ->with(['latestReport'])
                ->get()
                ->map(fn($v) => [
                    'kode' => $v->code,
                    'nama' => $v->name,
                    'provinsi' => $v->province,
                    'level' => $v->current_level,
                    'status' => $v->level_name,
                    'level_color' => $v->level_color,
                    'latitude' => $v->latitude,
                    'longitude' => $v->longitude,
                    'latest_report' => $v->latestReport ? [
                        'tanggal' => $v->latestReport->report_date->toDateString(),
                        'level' => $v->latestReport->status_level,
                        'status' => $v->latestReport->level_name,
                        'rekomendasi' => $v->latestReport->recommendation,
                    ] : null,
                ]);

            return response()->json([
                'success' => true,
                'message' => "Data gunungapi dengan level {$level} berhasil diambil",
                'level' => $level,
                'data' => $volcanoes,
                'count' => $volcanoes->count(),
                'timestamp' => now()->toIso8601String(),
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil data gunungapi',
                'error' => $e->getMessage(),
                'timestamp' => now()->toIso8601String(),
            ], 500);
        }
    }

    /**
     * Get critical/active volcanoes
     * 
     * GET /api/volcanoes/critical
     * 
     * @return JsonResponse
     */
    public function critical(): JsonResponse
    {
        try {
            $volcanoes = Volcano::critical()
                ->with(['latestReport'])
                ->get()
                ->map(fn($v) => [
                    'kode' => $v->code,
                    'nama' => $v->name,
                    'provinsi' => $v->province,
                    'level' => $v->current_level,
                    'status' => $v->level_name,
                    'level_color' => $v->level_color,
                    'latitude' => $v->latitude,
                    'longitude' => $v->longitude,
                    'pos_pga' => $v->pos_pga_name,
                    'latest_report' => $v->latestReport ? [
                        'tanggal' => $v->latestReport->report_date->toDateString(),
                        'level' => $v->latestReport->status_level,
                        'status' => $v->latestReport->level_name,
                        'rekomendasi' => $v->latestReport->recommendation,
                    ] : null,
                ]);

            return response()->json([
                'success' => true,
                'message' => 'Data gunungapi kritis berhasil diambil',
                'data' => $volcanoes,
                'count' => $volcanoes->count(),
                'timestamp' => now()->toIso8601String(),
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil data gunungapi kritis',
                'error' => $e->getMessage(),
                'timestamp' => now()->toIso8601String(),
            ], 500);
        }
    }
}

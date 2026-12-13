<?php

namespace Tests\Feature;

use App\Models\Volcano;
use App\Models\ActivityReport;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/**
 * Volcano API Feature Tests
 * 
 * MAGMA API Hackathon 2026 - Testing Requirements
 * Tests all 5 volcano API endpoints for functionality and compliance
 */
class VolcanoApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Seed test data
        $this->seed(\Database\Seeders\VolcanoSeeder::class);
    }

    /**
     * Test: GET /api/volcanoes returns 200 with all volcanoes
     */
    public function test_get_all_volcanoes_returns_200_with_data(): void
    {
        $response = $this->getJson('/api/volcanoes');

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'success',
                     'message',
                     'data' => [
                         '*' => [
                             'kode',
                             'nama',
                             'provinsi',
                             'kabupaten',
                             'latitude',
                             'longitude',
                             'elevasi',
                             'level',
                             'status',
                         ]
                     ],
                     'count',
                     'timestamp',
                 ])
                 ->assertJson([
                     'success' => true,
                     'count' => 10,
                 ]);
    }

    /**
     * Test: GET /api/volcanoes/{code} returns 200 for existing volcano
     */
    public function test_get_volcano_by_code_returns_200(): void
    {
        $response = $this->getJson('/api/volcanoes/MER');

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'success',
                     'message',
                     'data' => [
                         'kode',
                         'nama',
                         'provinsi',
                         'kabupaten',
                         'latitude',
                         'longitude',
                         'elevasi',
                         'level',
                         'status',
                         'level_color',
                         'level_sejak',
                         'ringkasan',
                         'pos_pga',
                         'pos_kontak',
                         'updated_at',
                     ],
                     'timestamp',
                 ])
                 ->assertJson([
                     'success' => true,
                     'data' => [
                         'kode' => 'MER',
                         'nama' => 'Merapi',
                     ],
                 ]);
    }

    /**
     * Test: GET /api/volcanoes/{code} returns 404 for non-existent volcano
     */
    public function test_get_nonexistent_volcano_returns_404(): void
    {
        $response = $this->getJson('/api/volcanoes/NOTEXIST');

        $response->assertStatus(404)
                 ->assertJson([
                     'success' => false,
                     'message' => 'Gunungapi tidak ditemukan',
                     'code' => 'NOTEXIST',
                 ]);
    }

    /**
     * Test: GET /api/volcanoes/critical returns only level >= 3
     */
    public function test_get_critical_volcanoes_filters_correctly(): void
    {
        $response = $this->getJson('/api/volcanoes/critical');

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'success',
                     'message',
                     'data',
                     'count',
                     'timestamp',
                 ]);

        $data = $response->json('data');
        
        // Verify all returned volcanoes have level >= 3
        foreach ($data as $volcano) {
            $this->assertGreaterThanOrEqual(3, $volcano['level'], 
                "Volcano {$volcano['nama']} has level {$volcano['level']}, expected >= 3");
        }

        // We seeded 1 level 4 + 2 level 3 = 3 critical volcanoes
        $response->assertJson(['count' => 3]);
    }

    /**
     * Test: GET /api/volcanoes/level/{level} returns correct volcanoes
     */
    public function test_get_volcanoes_by_level_returns_correct_data(): void
    {
        // Test level 2 (should return 3 volcanoes: KEL, SIN, RIN)
        $response = $this->getJson('/api/volcanoes/level/2');

        $response->assertStatus(200)
                 ->assertJson([
                     'success' => true,
                     'level' => 2,
                     'count' => 3,
                 ]);

        $data = $response->json('data');
        
        // Verify all returned volcanoes have level = 2
        foreach ($data as $volcano) {
            $this->assertEquals(2, $volcano['level'], 
                "Volcano {$volcano['nama']} has level {$volcano['level']}, expected 2");
        }
    }

    /**
     * Test: GET /api/volcanoes/level/{level} returns 400 for invalid level
     */
    public function test_get_volcanoes_by_invalid_level_returns_400(): void
    {
        $response = $this->getJson('/api/volcanoes/level/5');

        $response->assertStatus(400)
                 ->assertJson([
                     'success' => false,
                     'message' => 'Level tidak valid. Gunakan 1-4',
                 ]);
    }

    /**
     * Test: GET /api/volcanoes/{code}/reports returns reports for volcano
     */
    public function test_get_volcano_reports_returns_data(): void
    {
        $response = $this->getJson('/api/volcanoes/SEM/reports');

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'success',
                     'message',
                     'volcano' => [
                         'code',
                         'name',
                         'level',
                         'status',
                     ],
                     'data',
                     'count',
                     'timestamp',
                 ])
                 ->assertJson([
                     'success' => true,
                     'volcano' => [
                         'code' => 'SEM',
                         'name' => 'Semeru',
                     ],
                 ]);

        // Semeru has 1 activity report in seed data
        $response->assertJson(['count' => 1]);
    }

    /**
     * Test: GET /api/volcanoes/{code}/reports returns 404 for non-existent volcano
     */
    public function test_get_reports_for_nonexistent_volcano_returns_404(): void
    {
        $response = $this->getJson('/api/volcanoes/NOTEXIST/reports');

        $response->assertStatus(404)
                 ->assertJson([
                     'success' => false,
                     'message' => 'Gunungapi tidak ditemukan',
                 ]);
    }

    /**
     * Test: All endpoints return proper JSON structure
     */
    public function test_all_endpoints_return_consistent_json_structure(): void
    {
        $endpoints = [
            '/api/volcanoes',
            '/api/volcanoes/MER',
            '/api/volcanoes/critical',
            '/api/volcanoes/level/1',
            '/api/volcanoes/MER/reports',
        ];

        foreach ($endpoints as $endpoint) {
            $response = $this->getJson($endpoint);

            $response->assertStatus(200)
                     ->assertJsonStructure([
                         'success',
                         'message',
                         'timestamp',
                     ]);
        }
    }

    /**
     * Test: Level colors are correct per level
     */
    public function test_volcano_level_colors_are_correct(): void
    {
        $expectedColors = [
            1 => '#3F6212', // Green
            2 => '#CA8A04', // Yellow
            3 => '#EA580C', // Orange
            4 => '#DC2626', // Red
        ];

        foreach ($expectedColors as $level => $expectedColor) {
            $volcano = Volcano::where('current_level', $level)->first();
            
            if ($volcano) {
                $this->assertEquals($expectedColor, $volcano->level_color,
                    "Level {$level} should have color {$expectedColor}");
            }
        }
    }

    /**
     * Test: Fallback mechanism adds source field
     */
    public function test_fallback_mechanism_adds_source_indicator(): void
    {
        $response = $this->getJson('/api/volcanoes');

        $data = $response->json('data');

        // All data from database should have source: historical_database
        foreach ($data as $volcano) {
            $this->assertEquals('historical_database', $volcano['source'],
                "Volcano {$volcano['nama']} should have source: historical_database");
        }
    }

    /**
     * Test: Volcano model relationships work correctly
     */
    public function test_volcano_has_activity_reports_relationship(): void
    {
        $semeru = Volcano::where('code', 'SEM')->first();
        
        $this->assertNotNull($semeru);
        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Collection::class, 
            $semeru->activityReports);
        $this->assertGreaterThan(0, $semeru->activityReports->count(),
            'Semeru should have at least 1 activity report');
    }

    /**
     * Test: Activity report belongs to volcano
     */
    public function test_activity_report_belongs_to_volcano(): void
    {
        $report = ActivityReport::where('volcano_code', 'SEM')->first();
        
        if ($report) {
            $this->assertNotNull($report->volcano);
            $this->assertEquals('SEM', $report->volcano->code);
            $this->assertEquals('Semeru', $report->volcano->name);
        }
    }

    /**
     * Test: Volcano scopes work correctly
     */
    public function test_volcano_scopes_filter_correctly(): void
    {
        // Test byLevel scope
        $level3Volcanoes = Volcano::byLevel(3)->get();
        $this->assertEquals(2, $level3Volcanoes->count());

        // Test active scope (level > 1)
        $activeVolcanoes = Volcano::active()->get();
        $this->assertEquals(6, $activeVolcanoes->count()); // 1+2+3 = 6 volcanoes

        // Test critical scope (level >= 3)
        $criticalVolcanoes = Volcano::critical()->get();
        $this->assertEquals(3, $criticalVolcanoes->count()); // 1+2 = 3 volcanoes
    }

    /**
     * Test: ISO8601 timestamp format in responses
     */
    public function test_responses_use_iso8601_timestamps(): void
    {
        $response = $this->getJson('/api/volcanoes/MER');

        $timestamp = $response->json('timestamp');
        
        // ISO8601 format: 2026-12-12T12:00:00+00:00
        $this->assertMatchesRegularExpression(
            '/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+\d{2}:\d{2}$/',
            $timestamp,
            'Timestamp should be in ISO8601 format'
        );
    }

    /**
     * Test: Response includes proper HTTP headers
     */
    public function test_responses_include_proper_content_type(): void
    {
        $response = $this->getJson('/api/volcanoes');

        $response->assertHeader('Content-Type', 'application/json');
    }
}

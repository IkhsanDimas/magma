<?php

namespace Database\Seeders;

use App\Models\Volcano;
use App\Models\ActivityReport;
use Illuminate\Database\Seeder;

/**
 * Volcano Seeder - Sample Data for MAGMA API Hackathon 2026
 * 
 * COMPLIANCE NOTE:
 * This is SAMPLE DATA for development and demo purposes only.
 * Real data will be synced from MAGMA API in production.
 * Data structure follows MAGMA API response format.
 */
class VolcanoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $volcanoes = [
            // Level 4 - AWAS (Merah)
            [
                'code' => 'SEM',
                'name' => 'Semeru',
                'province' => 'Jawa Timur',
                'regency' => 'Lumajang',
                'latitude' => -8.1077,
                'longitude' => 112.9222,
                'elevation_m' => 3676,
                'current_level' => 4,
                'level_name' => 'Awas',
                'level_since' => now()->subDays(5),
                'latest_summary' => 'Erupsi efusif berlangsung terus-menerus. Luncuran awan panas guguran sejauh 5 km ke arah tenggara. Lava pijar terlihat pada malam hari.',
                'pos_pga_name' => 'Pos Pengamatan Gunung Api Semeru',
                'pos_pga_contact' => '+62 334 421877',
                'pos_pga_latitude' => -8.0855,
                'pos_pga_longitude' => 112.9344,
                'metadata' => [
                    'type' => 'Stratovolcano',
                    'last_eruption' => 2024,
                    'danger_radius_km' => 8,
                ],
                'last_synced_at' => now(),
                'reports' => [
                    [
                        'notice_number' => 'VAR/SEM/2026/245',
                        'report_date' => now()->subHours(6),
                        'status_level' => 4,
                        'visual_description' => 'Gunung terlihat jelas hingga tertutup kabut. Teramati asap kawah utama berwarna abu-abu dengan intensitas tebal tinggi ±1500 meter dari puncak. Luncuran awan panas guguran sejauh ±4800 meter ke arah tenggara dengan tinggi kolom ±1200 meter.',
                        'climate_description' => 'Cuaca cerah hingga hujan, angin lemah hingga sedang ke arah tenggara, suhu udara 18-22°C, kelembaban 75-85%.',
                        'seismic_description' => 'Gempa hembusan: 45 kali, Gempa guguran: 128 kali, Gempa vulkanik dalam: 8 kali, Gempa tektonik jauh: 2 kali. Tremor menerus dengan amplitudo 1-15 mm (dominan 3 mm).',
                        'recommendation' => 'Masyarakat/pengunjung/wisatawan tidak diperbolehkan melakukan aktivitas dalam radius 8 km dari puncak Gunung Semeru. Masyarakat diminta waspada terhadap potensi awan panas guguran, lava pijar, dan guguran batu pada radius 13 km di sektor tenggara-selatan.',
                        'photo_url' => null,
                        'source_url' => 'https://magma.esdm.go.id/v1/vona/SEM-2026-245',
                        'raw_data' => null,
                    ],
                ],
            ],

            // Level 3 - SIAGA (Oranye)
            [
                'code' => 'MER',
                'name' => 'Merapi',
                'province' => 'D.I. Yogyakarta',
                'regency' => 'Sleman',
                'latitude' => -7.5407,
                'longitude' => 110.4460,
                'elevation_m' => 2930,
                'current_level' => 3,
                'level_name' => 'Siaga',
                'level_since' => now()->subDays(12),
                'latest_summary' => 'Aktivitas vulkanik meningkat. Volume kubah lava meningkat 2500 m³/hari. Potensi guguran lava pijar dan awan panas sejauh 3-5 km.',
                'pos_pga_name' => 'Pos Pengamatan Gunung Api Merapi - Babadan',
                'pos_pga_contact' => '+62 274 514192',
                'pos_pga_latitude' => -7.5133,
                'pos_pga_longitude' => 110.4461,
                'metadata' => [
                    'type' => 'Stratovolcano',
                    'last_eruption' => 2021,
                    'danger_radius_km' => 5,
                ],
                'last_synced_at' => now(),
                'reports' => [
                    [
                        'notice_number' => 'VAR/MER/2026/189',
                        'report_date' => now()->subHours(12),
                        'status_level' => 3,
                        'visual_description' => 'Gunung terlihat jelas. Asap kawah berwarna putih tipis dengan intensitas sedang tinggi ±50-200 meter dari puncak. Teramati kubah lava di kawah tengah dengan volume ±850.000 m³. Guguran lava pijar teramati pada malam hari sejauh 500-1200 meter ke barat daya.',
                        'climate_description' => 'Cerah hingga hujan ringan, angin lemah ke arah barat, suhu 20-24°C, kelembaban 70-85%.',
                        'seismic_description' => 'Gempa guguran: 42 kali, Gempa hembusan: 18 kali, Gempa vulkanik dangkal: 12 kali, Gempa vulkanik dalam: 4 kali, Gempa tektonik lokal: 1 kali.',
                        'recommendation' => 'Masyarakat tidak diperbolehkan beraktivitas dalam radius 5 km dari puncak. Waspada potensi awan panas dan guguran lava pijar pada sektor barat daya - selatan - tenggara sejauh 7 km.',
                        'photo_url' => null,
                        'source_url' => 'https://magma.esdm.go.id/v1/vona/MER-2026-189',
                        'raw_data' => null,
                    ],
                ],
            ],

            [
                'code' => 'KRA',
                'name' => 'Krakatau',
                'province' => 'Lampung',
                'regency' => 'Lampung Selatan',
                'latitude' => -6.1021,
                'longitude' => 105.4233,
                'elevation_m' => 157,
                'current_level' => 3,
                'level_name' => 'Siaga',
                'level_since' => now()->subDays(45),
                'latest_summary' => 'Aktivitas erupsi intermiten. Kolom abu vulkanik mencapai ketinggian 400-800 meter. Lontaran material pijar radius 500 meter.',
                'pos_pga_name' => 'Pos Pengamatan Gunung Api Anak Krakatau',
                'pos_pga_contact' => '+62 721 787878',
                'pos_pga_latitude' => -6.1055,
                'pos_pga_longitude' => 105.4155,
                'metadata' => [
                    'type' => 'Stratovolcano',
                    'last_eruption' => 2024,
                    'danger_radius_km' => 5,
                ],
                'last_synced_at' => now(),
                'reports' => [],
            ],

            // Level 2 - WASPADA (Kuning)
            [
                'code' => 'KEL',
                'name' => 'Kelud',
                'province' => 'Jawa Timur',
                'regency' => 'Kediri',
                'latitude' => -7.9308,
                'longitude' => 112.3083,
                'elevation_m' => 1731,
                'current_level' => 2,
                'level_name' => 'Waspada',
                'level_since' => now()->subDays(23),
                'latest_summary' => 'Peningkatan aktivitas seismik. Suhu kawah naik 2°C. Warna danau kawah berubah dari hijau menjadi putih keabu-abuan.',
                'pos_pga_name' => 'Pos Pengamatan Gunung Api Kelud',
                'pos_pga_contact' => '+62 354 392065',
                'pos_pga_latitude' => -7.9222,
                'pos_pga_longitude' => 112.3011,
                'metadata' => [
                    'type' => 'Stratovolcano',
                    'last_eruption' => 2014,
                    'danger_radius_km' => 3,
                ],
                'last_synced_at' => now(),
                'reports' => [],
            ],

            [
                'code' => 'SIN',
                'name' => 'Sinabung',
                'province' => 'Sumatera Utara',
                'regency' => 'Karo',
                'latitude' => 3.1700,
                'longitude' => 98.3920,
                'elevation_m' => 2460,
                'current_level' => 2,
                'level_name' => 'Waspada',
                'level_since' => now()->subDays(67),
                'latest_summary' => 'Kubah lava aktif namun pertumbuhan melambat. Asap kawah tinggi 50-200 meter. Potensi guguran terbatas.',
                'pos_pga_name' => 'Pos Pengamatan Gunung Api Sinabung',
                'pos_pga_contact' => '+62 628 532000',
                'pos_pga_latitude' => 3.1588,
                'pos_pga_longitude' => 98.3844,
                'metadata' => [
                    'type' => 'Stratovolcano',
                    'last_eruption' => 2020,
                    'danger_radius_km' => 3,
                ],
                'last_synced_at' => now(),
                'reports' => [],
            ],

            [
                'code' => 'RIN',
                'name' => 'Rinjani',
                'province' => 'Nusa Tenggara Barat',
                'regency' => 'Lombok Timur',
                'latitude' => -8.4119,
                'longitude' => 116.4628,
                'elevation_m' => 3726,
                'current_level' => 2,
                'level_name' => 'Waspada',
                'level_since' => now()->subDays(89),
                'latest_summary' => 'Peningkatan kegempaan tektonik. Deformasi terdeteksi 2 cm/bulan. Fumarol aktif pada kawah Barujari.',
                'pos_pga_name' => 'Pos Pengamatan Gunung Api Rinjani',
                'pos_pga_contact' => '+62 370 632800',
                'pos_pga_latitude' => -8.3988,
                'pos_pga_longitude' => 116.4555,
                'metadata' => [
                    'type' => 'Caldera',
                    'last_eruption' => 2016,
                    'danger_radius_km' => 3,
                ],
                'last_synced_at' => now(),
                'reports' => [],
            ],

            // Level 1 - NORMAL (Hijau)
            [
                'code' => 'BRO',
                'name' => 'Bromo',
                'province' => 'Jawa Timur',
                'regency' => 'Probolinggo',
                'latitude' => -7.9425,
                'longitude' => 112.9533,
                'elevation_m' => 2329,
                'current_level' => 1,
                'level_name' => 'Normal',
                'level_since' => now()->subDays(145),
                'latest_summary' => 'Aktivitas vulkanik normal. Asap kawah tipis berwarna putih tinggi 50-100 meter. Kegempaan rendah.',
                'pos_pga_name' => 'Pos Pengamatan Gunung Api Bromo',
                'pos_pga_contact' => '+62 335 541414',
                'pos_pga_latitude' => -7.9377,
                'pos_pga_longitude' => 112.9488,
                'metadata' => [
                    'type' => 'Stratovolcano',
                    'last_eruption' => 2016,
                    'danger_radius_km' => 1,
                ],
                'last_synced_at' => now(),
                'reports' => [],
            ],

            [
                'code' => 'TAM',
                'name' => 'Tangkuban Perahu',
                'province' => 'Jawa Barat',
                'regency' => 'Bandung Barat',
                'latitude' => -6.7700,
                'longitude' => 107.6000,
                'elevation_m' => 2084,
                'current_level' => 1,
                'level_name' => 'Normal',
                'level_since' => now()->subDays(234),
                'latest_summary' => 'Aktivitas vulkanik normal. Fumarol lemah pada kawah Ratu. Suhu normal 85-95°C.',
                'pos_pga_name' => 'Pos Pengamatan Gunung Api Tangkuban Perahu',
                'pos_pga_contact' => '+62 22 2700375',
                'pos_pga_latitude' => -6.7633,
                'pos_pga_longitude' => 107.5944,
                'metadata' => [
                    'type' => 'Stratovolcano',
                    'last_eruption' => 2019,
                    'danger_radius_km' => 1,
                ],
                'last_synced_at' => now(),
                'reports' => [],
            ],

            [
                'code' => 'SAL',
                'name' => 'Salak',
                'province' => 'Jawa Barat',
                'regency' => 'Bogor',
                'latitude' => -6.7108,
                'longitude' => 106.7267,
                'elevation_m' => 2211,
                'current_level' => 1,
                'level_name' => 'Normal',
                'level_since' => now()->subDays(567),
                'latest_summary' => 'Aktivitas vulkanik normal. Tidak teramati asap kawah. Kegempaan sangat rendah.',
                'pos_pga_name' => 'Pos Pengamatan Gunung Api Salak',
                'pos_pga_contact' => '+62 251 8321012',
                'pos_pga_latitude' => -6.7044,
                'pos_pga_longitude' => 106.7211,
                'metadata' => [
                    'type' => 'Stratovolcano',
                    'last_eruption' => 1938,
                    'danger_radius_km' => 1,
                ],
                'last_synced_at' => now(),
                'reports' => [],
            ],

            [
                'code' => 'GAL',
                'name' => 'Galunggung',
                'province' => 'Jawa Barat',
                'regency' => 'Tasikmalaya',
                'latitude' => -7.2500,
                'longitude' => 108.0583,
                'elevation_m' => 2168,
                'current_level' => 1,
                'level_name' => 'Normal',
                'level_since' => now()->subDays(789),
                'latest_summary' => 'Aktivitas vulkanik normal. Danau kawah tenang dengan pH normal. Suhu air 28-32°C.',
                'pos_pga_name' => 'Pos Pengamatan Gunung Api Galunggung',
                'pos_pga_contact' => '+62 265 331076',
                'pos_pga_latitude' => -7.2444,
                'pos_pga_longitude' => 108.0522,
                'metadata' => [
                    'type' => 'Stratovolcano',
                    'last_eruption' => 1984,
                    'danger_radius_km' => 1,
                ],
                'last_synced_at' => now(),
                'reports' => [],
            ],
        ];

        foreach ($volcanoes as $volcanoData) {
            $reports = $volcanoData['reports'] ?? [];
            unset($volcanoData['reports']);

            $volcano = Volcano::create($volcanoData);

            // Create activity reports if any
            foreach ($reports as $reportData) {
                $volcano->activityReports()->create(array_merge(
                    $reportData,
                    ['volcano_code' => $volcano->code]
                ));
            }
        }

        $this->command->info('✅ Seeded ' . count($volcanoes) . ' volcanoes successfully!');
        $this->command->info('   - Level 4 (Awas): 1 volcano');
        $this->command->info('   - Level 3 (Siaga): 2 volcanoes');
        $this->command->info('   - Level 2 (Waspada): 3 volcanoes');
        $this->command->info('   - Level 1 (Normal): 4 volcanoes');
    }
}

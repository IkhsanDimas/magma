# Siaga Magma

Aplikasi peringatan dini gunung api berbasis Laravel dan frontend Blade. Versi saat ini sudah memiliki implementasi FE lengkap dan siap dilanjutkan ke lapisan BE/integrasi API MAGMA serta Supabase.

## Status Proyek

### Sudah tersedia

- Laravel application dengan route utama `/`.
- Tampilan Siaga Magma pada `resources/views/siaga.blade.php`.
- CSS dan JavaScript frontend pada `public/css` dan `public/js`.
- Leaflet + OpenStreetMap untuk peta lokasi, radius bahaya, Pos PGA, dan marker pengguna.
- Pemilihan lokasi, GPS, level status, tren, panduan, poster, dan checklist tas siaga.
- Cache darurat frontend melalui `localStorage`.
- Konfigurasi Supabase awal pada `config/supabase.php`.
- Data sementara/mock pada `public/js/data.js`.

### Belum terhubung

- Login MAGMA Indonesia dan penyimpanan Bearer token.
- Sinkronisasi data MAGMA ke backend.
- Penyimpanan dan sinkronisasi Supabase.
- Endpoint API Laravel untuk frontend.
- Jadwal sinkronisasi berkala atau command Artisan.
- Peta bahaya resmi dari WMS PVMBG.
- Testing integrasi API dan fallback Supabase.

## Jalankan Proyek

Persyaratan:

- PHP 8.4 atau versi Laravel yang didukung.
- Composer.
- Akses internet untuk Leaflet dan OpenStreetMap.

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan serve --host=127.0.0.1 --port=8000
```

Buka:

```text
http://127.0.0.1:8000/
```

Validasi:

```bash
php artisan test
php artisan route:list
```

## Struktur Relevan untuk BE

```text
app/
├── Http/Controllers/        # Controller API/MAGMA/Supabase
├── Services/                # Auth dan klien API MAGMA
└── Models/                  # Model snapshot gunung dan laporan

routes/
├── web.php                  # Route halaman Blade
└── api.php                  # Akan berisi endpoint frontend

config/
├── magma.php                # Konfigurasi API MAGMA
└── supabase.php             # Konfigurasi Supabase

public/js/data.js            # Data mock; target penggantinya response API
public/js/app.js             # Frontend; lakukan perubahan kecil pada sumber data
resources/views/siaga.blade.php
```

Folder `laravel-temp/` yang tersisa dari proses scaffold lama harus dihapus sebelum commit final.

## Integrasi MAGMA yang Dibutuhkan

Dokumentasi resmi:

```text
https://documenter.getpostman.com/view/8106830/2sBY4Mu1rW
```

Base API:

```text
https://vsi.esdm.go.id/data
```

### Autentikasi

Semua pemanggilan autentikasi dan endpoint `/api/v2/**` wajib dilakukan melalui Laravel backend.

```text
POST /api/login/stakeholder?app_id={MAGMA_APP_ID}&secret_key={MAGMA_APP_SECRET}
```

Response login memberikan:

```text
token
Bearer sebagai type Authorization
expired_at
days_remaining
```

Gunakan header Bearer pada setiap request `/api/v2/**`:

```http
Authorization: Bearer {token}
```

Jangan:

- menyimpan App ID, Secret Key, atau Bearer token di JavaScript/Blade;
- memasukkan `MAGMA_APP_SECRET` ke variabel `VITE_*`;
- melakukan login setiap kali frontend memanggil API;
- menyimpan token MAGMA permanen di `localStorage`;
- melakukan polling API MAGMA kurang dari 3 detik;
- mengulang `429` dalam loop;
- mengirim Secret Key melalui response atau log.

### Batas Teknis API

- Login berhasil maksimal 1 kali per jam per App ID.
- Percobaan login gagal maksimal 10 kali per jam.
- Endpoint `/api/v2/**` maksimal 60 permintaan per menit.
- Maksimal 5.000 permintaan per hari, reset pukul 07.00 WIB.
- Jika mendapat `429`, baca header `Retry-After` dan tunggu sesuai nilai tersebut.
- Pastikan koneksi tetap aman dan amati masa berlaku pasangan kredensial.

## Variabel Environment

Tambahkan ke `.env` lokal, tetapi jangan commit `.env`:

```env
MAGMA_API_BASE_URL=https://vsi.esdm.go.id/data
MAGMA_APP_ID=
MAGMA_APP_SECRET=
MAGMA_CACHE_TTL=600
MAGMA_SYNC_INTERVAL=300

SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_DB_HOST=
SUPABASE_DB_PORT=5432
SUPABASE_DB_DATABASE=postgres
SUPABASE_DB_USERNAME=postgres
SUPABASE_DB_PASSWORD=
```

Service Role Key Supabase hanya boleh digunakan backend. Variabel `SUPABASE_ANON_KEY` tidak boleh dipakai untuk operasi administratif atau penulisan data sensitif.

## Endpoint MAGMA Prioritas

Untuk halaman utama, integrasikan endpoint berikut terlebih dahulu:

| Fungsi | Endpoint | Wajib auth |
|---|---|---|
| Daftar gunung dan koordinat | `GET /api/v2/volcano/list` | Ya |
| Ringkasan status beserta tanggal berlaku | `GET /api/v2/volcano/list/status-date` | Ya |
| Laporan aktivitas terbaru semua gunung | `GET /api/v2/volcano/var` | Ya |
| Riwayat laporan satu gunung | `GET /api/v2/volcano/var/{code}?page=1` | Ya |
| Detail laporan tertentu | `GET /api/v2/volcano/var/{code}/{noticenumber}` | Ya |
| Status lokasi terhadap zona bahaya | `GET /api/public/geohazard/my-location?lat={lat}&lng={lng}` | Tidak |

Endpoint pendukung yang dapat ditambahkan setelah MVP:

```text
GET /api/v2/volcano/ven/latest
GET /api/v2/volcano/vona/latest
GET /api/v2/volcano/visual?volcano_code={code}&page=0&size=20
GET /api/v2/volcano/helicorder?volcano_code={code}&page=0&size=20
GET /api/public/cap/feed
GET /api/public/geohazard/map-layer/layers
```

## Kontrak Endpoint Laravel untuk FE

Backend perlu menyediakan endpoint bawah ini untuk frontend. Response frontend dapat dinormalisasi ke bentuk JSON yang stabil tanpa memproyeksikan struktur upstream secara langsung.

```text
GET /api/volcanoes
GET /api/volcanoes/{code}
GET /api/volcanoes/{code}/reports
GET /api/geohazard/location?lat={lat}&lng={lng}
```

Contoh respons ringkas untuk daftar gunung:

```json
[
  {
    "code": "MER",
    "name": "Merapi",
    "latitude": -7.542,
    "longitude": 110.442,
    "elevation_m": 2968,
    "level": 3,
    "level_name": "Siaga",
    "level_since": "2026-07-15",
    "province": "Daerah Istimewa Yogyakarta dan Jawa Tengah",
    "has_vona": false
  }
]
```

Contoh respons detail/laporan harus tetap menyertakan:

```text
status_level
tanggal_laporan
visual_description
climate_description
seismic_description
recommendation
photo_url
coordinates
observation_time_zone
updated_at
```

## Alur Integrasi yang Direkomendasikan

```text
Login MAGMA via Laravel
  -> Simpan Bearer token di cache backend
  -> Ambil endpoint MAGMA terpilih
  -> Normalisasi response
  -> Simpan snapshot ke Supabase/cache
  -> Sediakan /api/volcanoes dan endpoint pendukung
  -> Frontend memakai JSON Laravel
  -> localStorage menjadi fallback terakhir
```

Sinkronisasi:

- Jalankan 5–10 menit sekali, bukan pada setiap refresh FE.
- Buat `php artisan magma:sync` sebagai command sinkronisasi awal.
- Jadwalkan command melalui Laravel scheduler setelah sinkronisasi stabil.
- Cache response Laravel 5–10 menit.
- Simpan snapshot terakhir agar bisa digunakan saat MAGMA tidak tersedia.
- Jangan melakukan panggilan detail untuk semua gunung jika masih bisa memakai satu laporan dari daftar VAR.

## Struktur Supabase yang Direkomendasikan

Tabel awal:

```text
volcanoes
activity_reports
eruption_events
vona_notices
cctv_feeds
observation_posts
sync_logs
```

Kolom minimum `volcanoes`:

```text
code
name
province
regency
latitude
longitude
 elevation_m
current_level
level_since
updated_at
```

Kolom minimum `activity_reports`:

```text
volcano_code
notice_number
report_date
status_level
visual_description
climate_description
seismic_description
recommendation
photo_url
source_url
updated_at
```

Supabase dapat dipakai sebagai snapshot/cadangan. Untuk MVP kompetisi, jangan membuat Supabase Realtime dulu sebelum sinkronisasi dan fallback stabil.

## Keamanan

- `.env` sudah diabaikan Git; pastikan tidak melakukan `git add -f .env`.
- Jangan commit App ID, Secret Key, token, atau Service Role Key.
- Validasi dan sanitasi semua `lat/lng` serta parameter route.
- Jangan merender konten HTML upstream ke browser tanpa sanitasi.
- Gunakan timeout dan retry terbatas untuk HTTP client Laravel.
- Catat kegagalan sinkronisasi ke log tanpa mencetak secret atau token.
- Bedakan:
  - `volcano` = zona KRB dari geohazard lookup;
  - `volcano_advisory` = model/prediksi, bukan KRB resmi.

## Urutan Pekerjaan Backend

1. Tambah `config/magma.php` dan variabel `.env`.
2. Buat service autentikasi MAGMA.
3. Terapkan cache token dari response `login`, termasuk `expired_at`.
4. Buat HTTP client Laravel dengan timeout, header Bearer, dan penanganan `401/403/429/timeout`.
5. Tambah command `magma:sync`.
6. Sinkronkan `/api/v2/volcano/list` dan `/api/v2/volcano/list/status-date`.
7. Sinkronkan laporan `/api/v2/volcano/var` untuk gunung yang dipakai website.
8. Buat `/api/volcanoes`, `/api/volcanoes/{code}`, dan `/api/volcanoes/{code}/reports`.
9. Ubah frontend dari `public/js/data.js` ke JSON endpoint Laravel.
10. Setelah aliran data stabil, hubungkan Supabase untuk snapshot.
11. Aktifkan scheduler sinkronisasi dan monitoring log.

## Keputusan MVP

Untuk kompetisi, backend harus memprioritaskan lima fungsi:

1. Daftar gunung dan status level.
2. Laporan aktivitas gunung terbaru.
3. Rekomendasi/radius bahaya yang berasal dari API.
4. Lokasi pengguna lewat geohazard public endpoint.
5. Cache + fallback agar halaman tetap hidup saat API bermasalah.

Fitur VONA, CCTV, seismik, gempa, gerakan tanah, dan WMS bersifat tambahan setelah MVP berjalan.

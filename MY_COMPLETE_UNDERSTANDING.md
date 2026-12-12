# PEMAHAMAN LENGKAP TERHADAP SEMUA ATURAN
## MAGMA API Hackathon 2026

---

## 📌 BAGIAN 1: KETENTUAN UMUM

### 1.1 Tentang Kompetisi
**Yang Saya Pahami:**
- Kompetisi pengembangan aplikasi berbasis MAGMA API
- Diselenggarakan oleh PVMBG (Pusat Vulkanologi dan Mitigasi Bencana Geologi)
- Format: Remote Hackathon (bekerja dari rumah/kampus)
- Durasi: 3 hari pengembangan (10-13 Desember 2026)

### 1.2 Peserta
**Yang Saya Pahami:**
- Target: Mahasiswa D1/D3/D4/S1 di Indonesia (negeri & swasta)
- Tim: 2-5 orang per tim
- Satu orang hanya boleh di satu tim (tidak boleh double team)
- Panitia bisa minta bukti status mahasiswa (KTM, surat keterangan)

**Aplikasi ke Tim HADASAN:**
- ✅ Tim kita 3 orang: Ikhsan (ketua), Hakim, Firzi
- ✅ Semua mahasiswa aktif
- ✅ Siapkan KTM untuk verifikasi jika diminta

### 1.3 Kewajiban Peserta
**Yang Saya Pahami:**
- Patuhi peraturan
- Ikuti jadwal yang ditetapkan
- Ikuti ketentuan teknis
- Ikuti arahan panitia

**Implikasi:**
- Jika panitia bilang "gunakan endpoint X", kita harus ikut
- Jika ada perubahan jadwal, kita harus adaptasi
- Ketentuan teknis = hukum mutlak (tidak bisa dilanggar)

---

## 📌 BAGIAN 2: TEMA DAN RUANG LINGKUP

### 2.1 Tema
**Yang Saya Pahami:**
- Tema: "Geological Disaster Resilience" (Ketangguhan Masyarakat terhadap Bencana Geologi)
- Fokus: Solusi digital untuk **membantu masyarakat** menghadapi bencana
- Kata kunci: **ketangguhan**, **masyarakat**, **bencana geologi**

**Pemahaman Mendalam:**
- Bukan hanya "monitoring" → tapi **membuat masyarakat lebih tangguh**
- Bukan hanya "informasi" → tapi **solusi actionable**
- Target pengguna: **masyarakat umum**, bukan hanya ahli geologi

### 2.2 Wajib Gunakan MAGMA API
**Yang Saya Pahami:**
- API MAGMA wajib jadi **salah satu sumber data** atau **komponen utama**
- Artinya: Aplikasi harus **benar-benar menggunakan** API MAGMA
- Tidak boleh: Aplikasi jalan tanpa MAGMA API sama sekali

**Pemahaman:**
- Minimal 1 endpoint MAGMA API digunakan
- Lebih banyak endpoint = lebih baik untuk nilai "Pemanfaatan API" (20%)
- Harus bisa tunjukkan integrasi saat demo

### 2.3 Ruang Lingkup yang Diperbolehkan
**Yang Saya Pahami:**
1. **Penyebaran informasi dan peringatan dini** 
   - Contoh: Notifikasi status gunung api berubah
   
2. **Visualisasi dan pemetaan**
   - Contoh: Peta interaktif gunung api Indonesia
   - Grafik aktivitas seismik
   
3. **Sistem pendukung keputusan mitigasi**
   - Contoh: "Jika status Waspada, lakukan A, B, C"
   - Panduan evakuasi
   
4. **Edukasi dan literasi kebencanaan**
   - Contoh: Artikel tentang bahaya letusan
   - Video tutorial mitigasi
   
5. **Sistem informasi untuk pemangku kepentingan**
   - Contoh: Dashboard untuk BPBD
   - Portal untuk relawan
   
6. **Integrasi dengan platform lain**
   - Contoh: Kirim notifikasi ke Telegram/WhatsApp
   - Webhook ke sistem lain

**Aplikasi ke Siaga MAGMA:**
- ✅ Penyebaran informasi (dashboard volcano status)
- ✅ Visualisasi (peta + grafik)
- ✅ Pendukung keputusan (rekomendasi mitigasi by status)
- ✅ Edukasi (info tentang gunung api)
- ✅ Target: Masyarakat + BPBD + relawan

### 2.4 Kebebasan Teknologi
**Yang Saya Pahami:**
- Bebas pilih teknologi stack (Laravel ✓, React, Vue, mobile, desktop)
- Bebas pilih platform (web ✓, mobile, desktop)
- Bebas pilih pendekatan (SPA, PWA, native app)

**Batasan:**
- Tetap harus sesuai tema
- Tetap harus patuhi ketentuan (keamanan, open source, dll)

---

## 📌 BAGIAN 3: PERSYARATAN PESERTA

### 3.1 Status Mahasiswa Aktif
**Yang Saya Pahami:**
- Harus punya bukti mahasiswa aktif (KTM, surat keterangan)
- Jika diminta panitia, wajib tunjukkan

### 3.2 Ketua Tim
**Yang Saya Pahami:**
- Setiap tim punya 1 ketua (Ikhsan untuk tim kita)
- Ketua = penghubung resmi dengan panitia
- Semua komunikasi official lewat ketua
- Ketua bertanggung jawab atas tim

**Implikasi:**
- Email dari panitia → ke Ikhsan
- Pengumuman → Ikhsan yang terima
- Credential API → dikirim ke Ikhsan
- Presentasi final → Ikhsan yang koordinasi

### 3.3 Tanggung Jawab Tim
**Yang Saya Pahami:**
- Peserta bertanggung jawab atas **seluruh aktivitas** dan **hasil kerja**
- Jika ada anggota tim yang melanggar → **seluruh tim** kena sanksi
- Jika ada anggota tim yang plagiarisme → **seluruh tim** diskualifikasi

**Implikasi:**
- Kita harus saling monitor
- Code review antar anggota tim
- Pastikan tidak ada yang copy-paste dari project lain
- Komunikasi dan koordinasi ketat

---

## 📌 BAGIAN 4: PENDAFTARAN DAN AKSES SUMBER DAYA

### 4.1 Pendaftaran
**Yang Saya Pahami:**
- Periode: 6-9 Desember 2026
- Media: Google Form
- Yang harus diisi:
  - Identitas semua anggota
  - Nama tim (HADASAN)
  - Asal perguruan tinggi
  - Deskripsi singkat ide/rencana aplikasi

**Action Item:**
- [ ] Isi Google Form (6-9 Des)
- [ ] Data yang perlu disiapkan:
  - KTM scan semua anggota
  - Nama lengkap + NIM
  - Email aktif
  - No. HP ketua tim (Ikhsan)
  - Deskripsi Siaga MAGMA (1-2 paragraf)

### 4.2 Credential API
**Yang Saya Pahami:**
- Setiap tim dapat 1 pasang: **App ID** + **Secret Key**
- Dikirim setelah pendaftaran approved
- Berlaku hanya selama kompetisi
- Setelah kompetisi selesai → credential dinonaktifkan
- Finalis → credential tetap aktif sampai penilaian akhir

### 4.3 Ketentuan Penggunaan Credential
**Yang Saya Pahami:**

**WAJIB:**
- ✅ Simpan Secret Key sebagai environment variable (.env)
- ✅ Gunakan hanya dari backend/server
- ✅ Jangan share ke luar tim

**DILARANG:**
- ❌ Taruh Secret Key di kode sumber
- ❌ Taruh Secret Key di repository publik
- ❌ Taruh Secret Key di client-side (browser/mobile)
- ❌ Bagikan ke tim lain
- ❌ Gunakan untuk kepentingan di luar kompetisi

**Jika Credential Bocor:**
- Lapor ke panitia SEGERA
- Credential akan dicabut
- Dapat 1x credential pengganti
- Bocor kedua kali = **DISKUALIFIKASI**

**Contoh Credential Bocor:**
```javascript
// ❌ BOCOR (di frontend JavaScript):
const API_KEY = "magma_secret_12345"; // Siapapun bisa lihat!

// ❌ BOCOR (di GitHub public repo):
// File: .env di-commit ke Git

// ✅ AMAN (di backend Laravel):
// File: .env (tidak di-commit)
MAGMA_SECRET_KEY=magma_secret_12345

// File: app/Services/MagmaApiService.php
$secret = env('MAGMA_SECRET_KEY'); // ✅ Aman
```

### 4.4 Pembatasan dan Pencabutan Akses
**Yang Saya Pahami:**
- Panitia bisa **batasi** akses (rate limit dikurangi)
- Panitia bisa **cabut** akses (credential dinonaktifkan)

**Alasan Pembatasan/Pencabutan:**
- Penyalahgunaan (terlalu banyak request)
- Pelanggaran ketentuan
- Credential bocor
- Pengujian keamanan (scanning, hacking)

---

## 📌 BAGIAN 5: PELAKSANAAN KOMPETISI

### 5.1 Technical Briefing (10 Desember 2026)
**Yang Saya Pahami:**
- Acara kick-off kompetisi
- Penjelasan tentang:
  - API MAGMA (endpoint apa saja)
  - Dokumentasi API (cara pakai)
  - Aturan penggunaan (do's & don'ts)
  - Sumber daya yang disediakan
  - Q&A

**Action Item:**
- [ ] Semua anggota tim hadir (Ikhsan, Hakim, Firzi)
- [ ] Catat semua endpoint yang dijelaskan
- [ ] Catat rate limiting yang dijelaskan
- [ ] Catat response format API
- [ ] Catat batasan penggunaan
- [ ] Tanya jika ada yang tidak jelas
- [ ] Minta contoh request/response jika perlu

### 5.2 Masa Pengembangan (10-13 Desember 2026)
**Yang Saya Pahami:**
- Durasi: 4 hari (3 hari kerja penuh + briefing)
- Format: Remote (kerja dari masing-masing)
- Komunikasi: Via kanal resmi (WA/Telegram grup)

**Timeline Realistis:**
```
Hari 1 (10 Des) - Setelah Briefing:
├─ Setup project Laravel ✓ (sudah)
├─ Setup API client MAGMA
├─ Testing koneksi API
├─ Database design
├─ Frontend framework setup
└─ Pembagian tugas detail

Hari 2 (11 Des) - Core Development:
├─ Backend: API integration, caching, fallback
├─ Frontend: UI/UX, peta, dashboard
└─ Testing antar komponen

Hari 3 (12 Des) - Feature Completion:
├─ Semua fitur selesai
├─ Integration testing
├─ Bug fixing
└─ Security audit

Hari 4 (13 Des) - Finalisasi:
├─ Dokumentasi lengkap
├─ Video demo
├─ Deploy ke hosting
├─ Final testing
└─ Submit (deadline malam)
```

### 5.3 Komunikasi dengan Panitia
**Yang Saya Pahami:**
- Gunakan kanal resmi (grup WA/Telegram)
- Jika ada masalah teknis → tanya
- Jika ada aturan yang tidak jelas → tanya
- Jika menemukan bug API → lapor

**Yang Boleh Ditanya:**
- ✅ "Endpoint X mengembalikan error 500, apakah API sedang down?"
- ✅ "Apakah boleh gunakan library X dengan lisensi Y?"
- ✅ "Bagaimana format response endpoint Z?"
- ✅ "Rate limit per hari berapa request?"

**Yang Tidak Boleh Ditanya:**
- ❌ "Tolong bantu fix bug di kode saya"
- ❌ "Gimana cara bikin fitur X?"
- ❌ "Minta contoh aplikasi dong"

### 5.4 Deadline Pengumpulan (14 Desember 2026)
**Yang Saya Pahami:**
- Deadline pasti: **14 Desember 2026**
- Waktu spesifik: Akan diinformasikan (asumsi: 23:59 WIB)
- Yang terlambat: **Tidak memenuhi syarat penilaian**
- Kecuali: Ada kebijakan khusus panitia (force majeure)

**Strategi:**
- Submit H-1 jika sudah siap (13 Des malam)
- Jangan last minute (risiko server down, internet lemot)
- Backup semua file sebelum submit

### 5.5 Seleksi 6 Finalis
**Yang Saya Pahami:**
- Panitia + juri evaluasi semua submission
- Dipilih 6 tim terbaik
- Pengumuman: 14 Desember 2026
- Finalis dihubungi secara resmi (email/WA ke ketua)

---

## 📌 BAGIAN 6: DELIVERABLES (YANG HARUS DIKUMPULKAN)

### 6.1 Kode Sumber
**Yang Saya Pahami:**
- **Semua** file yang diperlukan untuk:
  - Menjalankan aplikasi
  - Membangun aplikasi (build)
  - Mengembangkan aplikasi (development)

**Yang Harus Ada:**
```
magma-project/
├── app/                    # Laravel app
├── resources/              # Views, assets
├── database/               # Migrations, seeders
├── tests/                  # Unit & feature tests
├── .env.example            # ✅ Tanpa nilai asli
├── composer.json           # Dependencies
├── package.json            # Frontend dependencies
├── README.md               # Instalasi & setup
├── DOCUMENTATION.md        # Dokumentasi aplikasi
├── DEPENDENCIES.md         # Daftar library + lisensi
├── SECURITY_AUDIT.md       # Hasil composer/npm audit
└── .gitignore              # ✅ .env harus di-ignore
```

**Yang TIDAK Boleh Ada:**
- ❌ `.env` dengan credential asli
- ❌ `/vendor` folder (akan di-install via composer)
- ❌ `/node_modules` folder (akan di-install via npm)
- ❌ File sampah (`.DS_Store`, `Thumbs.db`)

### 6.2 Aplikasi yang Bisa Dijalankan
**Yang Saya Pahami:**
- Aplikasi harus **bisa dijalankan** atau **didemokan**
- Bentuk:
  - **Web app**: URL yang bisa diakses (deploy ke hosting)
  - **Mobile app**: APK file (Android) atau TestFlight (iOS)
  - **Desktop app**: Executable file

**Untuk Siaga MAGMA (Web App):**
- Deploy ke: Railway / Vercel / Heroku / Fly.io (pilih yang support Laravel)
- URL: https://siaga-magma.railway.app (contoh)
- **WAJIB HTTPS** (tidak boleh HTTP)

**Checklist Deploy:**
- [ ] SSL Certificate aktif (HTTPS)
- [ ] Environment variable di-set (MAGMA_APP_ID, MAGMA_SECRET_KEY)
- [ ] Database di-migrate
- [ ] Assets di-build (npm run build)
- [ ] Aplikasi bisa diakses tanpa error
- [ ] Responsive di mobile & desktop

### 6.3 Dokumentasi Aplikasi
**Yang Saya Pahami:**
File: `DOCUMENTATION.md` harus berisi:

1. **Nama dan Deskripsi**
   - Nama: Siaga MAGMA
   - Deskripsi: Apa itu, untuk siapa, kenapa dibuat

2. **Permasalahan yang Diselesaikan**
   - Masalah: Masyarakat tidak dapat info real-time gunung api
   - Solusi: Dashboard monitoring dengan notifikasi

3. **Fitur Utama dan Cara Kerja**
   - List semua fitur
   - Penjelasan cara kerja setiap fitur
   - User flow

4. **Pemanfaatan API MAGMA**
   - Endpoint apa saja yang digunakan
   - Untuk fitur apa
   - Frekuensi pemanggilan

5. **Teknologi yang Digunakan**
   - Backend: Laravel 13
   - Frontend: Blade + Alpine.js + Tailwind
   - Database: MySQL
   - Peta: Leaflet.js
   - Chart: Chart.js
   - Hosting: Railway

6. **Petunjuk Instalasi dan Penggunaan**
   ```bash
   # Clone repository
   git clone https://github.com/team-hadasan/siaga-magma
   
   # Install dependencies
   composer install
   npm install
   
   # Setup environment
   cp .env.example .env
   php artisan key:generate
   
   # Setup database
   php artisan migrate
   
   # Build frontend
   npm run build
   
   # Run server
   php artisan serve
   ```

7. **Link Repository**
   - GitHub: https://github.com/team-hadasan/siaga-magma

### 6.4 Video Demonstrasi
**Yang Saya Pahami:**
- Format: Video (MP4 recommended)
- Platform: YouTube (unlisted/public)
- Durasi: 3-5 menit (tidak disebutkan tapi standard)

**Konten Video:**
1. Opening (10 detik)
   - Nama tim: HADASAN
   - Nama aplikasi: Siaga MAGMA
   - Tagline

2. Problem Statement (30 detik)
   - Masalah yang ada
   - Kenapa penting

3. Solution Overview (30 detik)
   - Aplikasi kita solusi apa
   - Unique selling point (fallback mechanism)

4. Demo Fitur (2-3 menit)
   - Fitur 1: Dashboard volcano status
   - Fitur 2: Peta interaktif
   - Fitur 3: Detail gunung api
   - Fitur 4: Notifikasi
   - Fitur 5: Fallback mechanism (tunjukkan saat API down)

5. Technical Highlight (30 detik)
   - Integrasi MAGMA API (tunjukkan network tab)
   - Teknologi yang digunakan

6. Impact & Future (30 detik)
   - Manfaat untuk masyarakat
   - Rencana pengembangan

7. Closing (10 detik)
   - Terima kasih
   - Contact/repository

**Tools untuk Buat Video:**
- Screen recording: OBS Studio (free)
- Editing: DaVinci Resolve (free) / CapCut
- Voiceover: Audacity (free)
- Thumbnail: Canva

### 6.5 Daftar Dependensi
**Yang Saya Pahami:**
File: `DEPENDENCIES.md` format:

```markdown
# Dependencies - Siaga MAGMA

## Backend (PHP/Laravel)
| Package | Version | License | Source | Usage |
|---------|---------|---------|--------|-------|
| Laravel | 13.46.0 | MIT | https://laravel.com | Framework |
| Guzzle | 8.7.0 | MIT | https://github.com/guzzle/guzzle | HTTP Client |

## Frontend (JavaScript)
| Package | Version | License | Source | Usage |
|---------|---------|---------|--------|-------|
| Leaflet.js | 1.9.4 | BSD-2-Clause | https://leafletjs.com | Maps |
| Chart.js | 4.4.0 | MIT | https://chartjs.org | Visualization |
| Alpine.js | 3.13.0 | MIT | https://alpinejs.dev | Interactivity |
| Tailwind CSS | 3.4.0 | MIT | https://tailwindcss.com | Styling |

## Database
| Package | Version | License | Usage |
|---------|---------|---------|-------|
| MySQL | 8.0 | GPL v2 | Data storage |

## Development Tools (Not Required to List)
- VS Code
- GitHub Copilot
- Figma
- Windows 11
```

**Kenapa Penting:**
- Juri perlu tahu semua komponen yang digunakan
- Verifikasi semua open source
- Cek lisensi compatibility

### 6.6 Hasil Audit Keamanan
**Yang Saya Pahami:**
File: `SECURITY_AUDIT.md` berisi output dari:

```bash
# Backend audit
composer audit

# Frontend audit  
npm audit
```

**Format:**
```markdown
# Security Audit Report

## Backend (Composer)
Date: 13 Desember 2026

### Audit Result
No security vulnerability advisories found.

### Command Output
```
$ composer audit
Auditing 111 packages...
No security vulnerability advisories found.
```

## Frontend (NPM)
Date: 13 Desember 2026

### Audit Result
found 0 vulnerabilities

### Command Output
```
$ npm audit
found 0 vulnerabilities
```

## Actions Taken
- All packages updated to latest secure versions
- No known vulnerabilities in production dependencies
```

**Jika Ada Vulnerability:**
```markdown
## Found Vulnerabilities

### High Severity
- Package: lodash@4.17.15
- Advisory: Prototype Pollution
- Path: lodash
- More Info: https://npmjs.com/advisories/1234

### Resolution
- Updated to lodash@4.17.21
- Vulnerability resolved
- Re-run audit: passed ✅
```

---

## 📌 BAGIAN 7: KRITERIA PENILAIAN

### 7.1 Aspek dan Bobot
**Yang Saya Pahami:**

| Aspek | Bobot | Pemahaman | Strategi |
|-------|-------|-----------|----------|
| **Relevansi dan Dampak** | 25% | Seberapa efektif mengurangi risiko bencana untuk masyarakat | Fokus user story masyarakat, bukan ahli geologi |
| **Inovasi dan Kreativitas** | 20% | Ada yang beda/unik dari solusi existing | Fallback mechanism sebagai USP |
| **Pemanfaatan API MAGMA** | 20% | Seberapa baik integrasi dengan API | Gunakan banyak endpoint, caching efisien |
| **Fungsionalitas & Kualitas** | 20% | Aplikasi jalan baik, kode berkualitas, aman | Testing, security audit, best practices |
| **Keberlanjutan** | 15% | Mudah dipelihara dan dikembangkan | Dokumentasi lengkap, modular code |

### 7.2 Relevansi dan Dampak (25%) - BOBOT TERBESAR
**Yang Saya Pahami:**
- Ini aspek **paling penting** (25%)
- Yang dinilai:
  - Apakah solusinya **relevan** dengan kebutuhan masyarakat?
  - Apakah ada **dampak nyata** untuk ketangguhan masyarakat?
  - Apakah **praktis** digunakan?

**Pertanyaan Juri yang Mungkin:**
- "Siapa target pengguna aplikasi ini?"
- "Bagaimana aplikasi ini membantu masyarakat menghadapi bencana?"
- "Apa bukti bahwa ini dibutuhkan?"
- "Apakah solusinya realistis untuk diimplementasikan?"

**Strategi Siaga MAGMA:**
1. **Target Pengguna Jelas:**
   - Primary: Masyarakat umum di sekitar gunung api
   - Secondary: BPBD, relawan, pemuda
   
2. **Dampak Konkret:**
   - Masyarakat dapat info real-time status gunung api
   - Masyarakat tahu jalur evakuasi terdekat
   - Masyarakat tahu apa yang harus dilakukan saat status naik
   
3. **User Story:**
   - "Pak Budi tinggal 10 km dari Gunung Merapi"
   - "Pak Budi buka Siaga MAGMA setiap hari"
   - "Suatu hari status berubah dari Normal → Waspada"
   - "Pak Budi dapat notifikasi"
   - "Pak Budi buka aplikasi, lihat rekomendasi mitigasi"
   - "Pak Budi siapkan tas darurat"
   - "Pak Budi cek jalur evakuasi"

4. **Data/Statistik (jika ada):**
   - 129 gunung api aktif di Indonesia
   - 10 juta+ penduduk di zona rawan
   - Literasi kebencanaan masih rendah

### 7.3 Inovasi dan Kreativitas (20%)
**Yang Saya Pahami:**
- Yang dinilai:
  - Apakah ada **fitur unik** yang belum ada di aplikasi lain?
  - Apakah ada **pendekatan kreatif** untuk solusi masalah?
  - Apakah ada **nilai tambah** dibanding solusi existing?

**Strategi Siaga MAGMA:**
1. **USP: Fallback Mechanism**
   - Live API → Cache → Historical
   - Transparansi (kasih tahu user sumber data)
   - Reliability tinggi

2. **Fitur Inovatif Lainnya:**
   - **Offline Mode (PWA)**: Daerah internet terbatas tetap bisa akses
   - **Multi-language**: Indonesia + Jawa + Sunda (daerah rawan)
   - **Voice Notification**: Untuk aksesibilitas
   - **Community Report**: Masyarakat bisa lapor kondisi lapangan
   - **Evacuation Route Optimization**: Hitung rute terdekat by lokasi

3. **Kreativitas UI/UX:**
   - Color-coded by status (hijau/kuning/oranye/merah)
   - Icon gunung api yang intuitif
   - Animasi untuk perubahan status
   - Dark mode untuk hemat baterai

### 7.4 Pemanfaatan API MAGMA (20%)
**Yang Saya Pahami:**
- Yang dinilai:
  - Seberapa banyak endpoint digunakan
  - Seberapa efisien penggunaan API (caching, rate limit)
  - Seberapa baik error handling
  - Seberapa optimal integrasi

**Strategi:**
1. **Gunakan Multiple Endpoints:**
   - GET /volcanos (list semua gunung api)
   - GET /volcanos/{id} (detail gunung api)
   - GET /var (Volcanic Activity Report)
   - GET /earthquakes (gempa vulkanik)
   - GET /status-history (riwayat perubahan status)

2. **Caching Efisien:**
   ```php
   // Token: cache 55 menit
   Cache::remember('token', 3300, ...);
   
   // List volcanos: cache 5 menit
   Cache::remember('volcanos', 300, ...);
   
   // Detail volcano: cache 3 menit
   Cache::remember("volcano_{$id}", 180, ...);
   ```

3. **Error Handling:**
   ```php
   try {
       $data = $api->getVolcanos();
   } catch (ConnectionException $e) {
       // Fallback ke cache
   } catch (RateLimitException $e) {
       // Tunggu dan retry
   } catch (Exception $e) {
       // Log error, tampilkan message user-friendly
   }
   ```

4. **Monitoring:**
   - Log setiap API call
   - Dashboard admin untuk lihat usage
   - Alert jika mendekati rate limit

### 7.5 Fungsionalitas dan Kualitas Teknis (20%)
**Yang Saya Pahami:**
- Yang dinilai:
  - Apakah aplikasi **berjalan tanpa error**?
  - Apakah **semua fitur berfungsi** dengan baik?
  - Apakah kode berkualitas (clean, maintainable)?
  - Apakah **aman** (security)?

**Sub-aspek Keamanan (7% dari 20% = 35% dari aspek ini):**
- Secret Key tidak di kode ✅
- HTTPS aktif ✅
- Input validation ✅
- No SQL injection ✅
- No XSS vulnerability ✅
- Dependencies aman (audit passed) ✅

**Strategi:**
1. **Testing:**
   - Unit test: 70%+ coverage
   - Feature test: Semua fitur critical
   - Browser testing: Chrome, Firefox, Safari
   - Device testing: Desktop, tablet, mobile

2. **Code Quality:**
   - Laravel best practices
   - PSR-12 coding standard
   - Laravel Pint untuk formatting
   - PHPStan untuk static analysis

3. **Performance:**
   - Page load < 3 detik
   - Lazy loading untuk images
   - Minify CSS/JS
   - Database query optimization (N+1 prevention)

4. **Accessibility:**
   - Semantic HTML
   - Alt text untuk images
   - Keyboard navigation
   - ARIA labels
   - Color contrast ratio WCAG AA

### 7.6 Keberlanjutan dan Potensi Pengembangan (15%)
**Yang Saya Pahami:**
- Yang dinilai:
  - Apakah **mudah dipelihara**?
  - Apakah **mudah dikembangkan**?
  - Apakah ada **roadmap** jelas?
  - Apakah **dokumentasi lengkap**?

**Strategi:**
1. **Dokumentasi:**
   - README.md lengkap
   - Code comments di fungsi complex
   - API documentation (jika buat API sendiri)
   - Architecture decision records

2. **Modular Architecture:**
   ```
   app/
   ├── Services/
   │   ├── MagmaApiService.php      # API integration
   │   ├── CacheService.php         # Caching logic
   │   └── NotificationService.php  # Notifications
   ├── Repositories/
   │   └── VolcanoRepository.php    # Database layer
   └── Http/
       └── Controllers/
           └── VolcanoController.php # Controller
   ```

3. **Roadmap (di DOCUMENTATION.md):**
   ```markdown
   ## Future Development
   
   ### Phase 2 (Q1 2027)
   - Mobile app (React Native)
   - Push notifications
   - User accounts & favorites
   
   ### Phase 3 (Q2 2027)
   - Community features (forum, reports)
   - Integration with WhatsApp bot
   - Multilingual (English, Jawa, Sunda)
   
   ### Phase 4 (Q3 2027)
   - Predictive analytics (ML)
   - Evacuation route optimization
   - Integration with government systems
   ```

4. **Extensibility:**
   - Easy to add new data sources
   - Easy to add new features
   - API endpoint untuk future mobile app

---

## 📌 BAGIAN 8: SELEKSI FINALIS DAN PENGHARGAAN

### 8.1 Evaluasi dan Seleksi
**Yang Saya Pahami:**
- Panitia + juri evaluasi **semua** submission
- Kriteria: 5 aspek penilaian (explained above)
- Hasil: **6 tim terbaik** sebagai finalis
- Pengumuman: **14 Desember 2026**

### 8.2 Notifikasi Finalis
**Yang Saya Pahami:**
- Finalis dihubungi **secara resmi** oleh panitia
- Media: Email/WhatsApp ke ketua tim (Ikhsan)
- Isi notifikasi:
  - Selamat lolos finalis
  - Jadwal presentasi final
  - Lokasi/format (offline/online)
  - Persiapan yang perlu dilakukan

### 8.3 Presentasi Final
**Yang Saya Pahami:**
- Finalis diminta **presentasi dan demo** aplikasi
- Audience: Dewan juri
- Format: Presentasi + Q&A

**Persiapan:**
1. **Slide Presentasi** (10-15 slide)
2. **Live Demo** (siap backup video jika gagal)
3. **Q&A Preparation** (latih jawab pertanyaan juri)

### 8.4 Kehadiran Final (Offline vs Online)
**Yang Saya Pahami:**
- Default: Offline di Holiday Inn Bandung (15 Des 2026)
- Jika domisili jauh: Boleh online via video conference
- Syarat online: Koordinasi dan approval panitia

**Untuk Tim HADASAN:**
- Cek lokasi kampus/domisili anggota
- Jika ada yang jauh dari Bandung: Konfirmasi ke panitia
- Jika online: Siapkan koneksi internet stabil, webcam, mic

**Hak Finalis Online:**
- Tetap dinilai sama dengan offline
- Tetap bisa menang
- Tetap dapat hadiah

### 8.5 Penyerahan Hadiah
**Yang Saya Pahami:**
- Offline: Langsung di acara
- Online: Dikoordinasikan panitia (kirim via kurir/transfer)

---

## 📌 BAGIAN 9: HAK KEKAYAAN INTELEKTUAL

### 9.1 Pengalihan Hak Ekonomi
**Yang Saya Pahami:**
- Dengan ikut kompetisi = **setuju alihkan hak ekonomi** ke PVMBG
- Hak ekonomi = hak untuk:
  - Menggunakan aplikasi
  - Mengembangkan aplikasi
  - Menggandakan aplikasi
  - Mengubah aplikasi
  - Memelihara aplikasi
  - Mengintegrasikan dengan sistem lain
  - Mendistribusikan aplikasi
  - Mengkomersialkan aplikasi

**Artinya:**
- PVMBG boleh pakai aplikasi kita untuk layanan publik
- PVMBG boleh develop lebih lanjut
- PVMBG boleh integrasikan dengan sistem MAGMA
- PVMBG boleh deploy ke server mereka

### 9.2 Hak Moral Pencipta
**Yang Saya Pahami:**
- Hak moral **tetap milik tim** (tidak dialihkan)
- Hak moral = hak untuk:
  - Dicantumkan nama sebagai pencipta
  - Mencegah perubahan yang merusak kehormatan
  
**Artinya:**
- Nama "Tim HADASAN" tetap tercantum di aplikasi
- Jika PVMBG publish aplikasi, harus mention tim kita
- Portofolio: Boleh cantumkan "Developed for PVMBG"

### 9.3 Surat Pernyataan Pengalihan Hak
**Yang Saya Pahami:**
- Jika menang: Wajib tanda tangan surat pengalihan hak
- Yang tanda tangan: **Semua anggota tim**
- Format: Disediakan panitia

**Action Item (jika menang):**
- [ ] Semua anggota hadir untuk tanda tangan
- [ ] Bawa KTP asli
- [ ] Baca surat dengan teliti sebelum tanda tangan

### 9.4 Komponen Pihak Ketiga
**Yang Saya Pahami:**
- Library/framework pihak ketiga **tetap tunduk** pada lisensi aslinya
- Contoh:
  - Laravel (MIT License) → Tetap MIT
  - Leaflet.js (BSD-2-Clause) → Tetap BSD-2-Clause

**Kewajiban:**
- Wajib sebutkan semua komponen pihak ketiga
- Wajib sebutkan lisensinya
- Wajib comply dengan lisensi (attribution, dsb)

### 9.5 Jaminan Non-Pelanggaran
**Yang Saya Pahami:**
- Tim **menjamin** hasil karya tidak melanggar HKI orang lain
- Artinya:
  - Tidak copy-paste kode orang lain tanpa izin
  - Tidak pakai aset (logo, gambar) tanpa izin
  - Tidak pakai library proprietary tanpa lisensi

**Jika Melanggar:**
- Tim bertanggung jawab (bisa dituntut)
- Diskualifikasi
- Hadiah ditarik kembali (jika sudah diberikan)

### 9.6 API dan Data MAGMA
**Yang Saya Pahami:**
- Gunakan API MAGMA dalam kompetisi **tidak memberikan** hak kepemilikan
- API MAGMA tetap milik PVMBG
- Data MAGMA tetap milik PVMBG

**Artinya:**
- Kita tidak boleh claim "API ini buatan kami"
- Kita tidak boleh jual akses API ke pihak lain
- Kita harus attribution "MAGMA Indonesia, PVMBG"

---

## 📌 BAGIAN 10: ETIKA DAN LARANGAN

### 10.1 Larangan Teknis
**Yang Saya Pahami:**

**1. Mengganggu/Merusak Layanan API**
- ❌ DILARANG: Request terlalu banyak (spam)
- ❌ DILARANG: DDoS attack
- ❌ DILARANG: Payload besar yang membebani server
- ✅ BOLEH: Request sesuai rate limit dengan caching

**2. Akses Tanpa Izin**
- ❌ DILARANG: Akses server PVMBG selain via API
- ❌ DILARANG: Akses database PVMBG
- ❌ DILARANG: Akses sistem internal PVMBG
- ✅ BOLEH: Akses via API dengan credential yang diberikan

**3. Menyebarluaskan Credential**
- ❌ DILARANG: Share App ID/Secret Key ke tim lain
- ❌ DILARANG: Post credential di forum/grup publik
- ❌ DILARANG: Commit credential ke GitHub public
- ✅ BOLEH: Share dalam tim sendiri (3 anggota)

**4. Plagiarisme**
- ❌ DILARANG: Copy project orang lain
- ❌ DILARANG: Claim hasil karya tim lain
- ❌ DILARANG: Copy-paste kode tanpa attribution
- ✅ BOLEH: Pakai library open source (dengan attribution)
- ✅ BOLEH: Pakai AI assistant (dengan disclose)

**5. Penyalahgunaan Data**
- ❌ DILARANG: Gunakan data untuk tujuan melanggar hukum
- ❌ DILARANG: Jual data MAGMA ke pihak lain
- ❌ DILARANG: Gunakan data di luar kompetisi (setelah credential dinonaktifkan)
- ✅ BOLEH: Gunakan data untuk aplikasi kompetisi

**6. Menyajikan Informasi Menyesatkan**
- ❌ DILARANG: Ubah status gunung api
- ❌ DILARANG: Ubah level aktivitas
- ❌ DILARANG: Buat prediksi palsu
- ❌ DILARANG: Tampilkan data lama sebagai data terkini
- ✅ BOLEH: Visualisasi data asli dengan jelas

**7. Mengganggu Kompetisi**
- ❌ DILARANG: Sabotase aplikasi tim lain
- ❌ DILARANG: Spam di grup komunikasi
- ❌ DILARANG: Tipu panitia/juri
- ✅ BOLEH: Kompetisi sehat dan fair

---

## 📌 BAGIAN 11: SANKSI DAN DISKUALIFIKASI

### 11.1 Jenis Sanksi
**Yang Saya Pahami:**
1. **Teguran**: Peringatan dari panitia
2. **Pembatasan Akses**: Rate limit dikurangi
3. **Diskualifikasi**: Dikeluarkan dari kompetisi

### 11.2 Penyebab Diskualifikasi
**Yang Saya Pahami:**

**1. Pemalsuan Identitas/Informasi**
- Contoh: Pakai KTM orang lain, bukan mahasiswa aktif
- Sanksi: **DISKUALIFIKASI**

**2. Plagiarisme**
- Contoh: Copy project GitHub orang lain
- Sanksi: **DISKUALIFIKASI**

**3. Pelanggaran HKI**
- Contoh: Pakai library proprietary tanpa lisensi
- Sanksi: **DISKUALIFIKASI**

**4. Penyalahgunaan API**
- Contoh: DDoS, hacking, scanning
- Sanksi: **DISKUALIFIKASI + tindakan hukum**

**5. Credential Bocor Kedua Kali**
- Bocor pertama: Ganti credential
- Bocor kedua: **DISKUALIFIKASI**

**6. Kecurangan**
- Contoh: Collab dengan tim lain, insider info
- Sanksi: **DISKUALIFIKASI**

### 11.3 Proses Pemberian Sanksi
**Yang Saya Pahami:**
- Panitia evaluasi tingkat pelanggaran
- Ringan: Teguran
- Sedang: Pembatasan akses
- Berat: Diskualifikasi
- Keputusan panitia **final**

---

## 📌 BAGIAN 12: KETENTUAN TEKNIS DAN KEAMANAN

### 12.1 Autentikasi
**Yang Saya Pahami:**

**Flow Autentikasi:**
```
1. Tim terima credential: App ID + Secret Key
2. Backend request token: POST /api/login dengan App ID + Secret Key
3. Server MAGMA return: Bearer Token
4. Backend simpan token di cache (55 menit)
5. Backend request data: GET /api/volcanos dengan Bearer Token di header
6. Server MAGMA return: Data JSON
```

**Implementasi:**
```php
// 1. Login (hanya 1x per jam)
$response = Http::post('https://magma.esdm.go.id/api/login', [
    'app_id' => env('MAGMA_APP_ID'),
    'secret_key' => env('MAGMA_SECRET_KEY')
]);
$token = $response->json()['token'];

// 2. Cache token
Cache::put('magma_token', $token, 3300); // 55 menit

// 3. Request data dengan token
$response = Http::withToken($token)
    ->get('https://magma.esdm.go.id/api/volcanos');
```

### 12.2 Token Management
**Yang Saya Pahami:**
- Token berlaku **sampai credential dinonaktifkan**
- Token bisa dipakai **berulang kali** (tidak expired)
- Token harus di-cache (jangan request baru terus)
- Token **wajib di header** `Authorization: Bearer {token}`

### 12.3 Credential Storage
**Yang Saya Pahami:**

**❌ SALAH (Berbahaya):**
```php
// Di controller
$secret = "magma_secret_12345"; // ❌ Hardcoded

// Di .env.example
MAGMA_SECRET_KEY=magma_secret_12345 // ❌ Real value

// Di frontend
const API_KEY = "magma_secret_12345"; // ❌ Bocor
```

**✅ BENAR:**
```php
// Di .env (tidak di-commit)
MAGMA_SECRET_KEY=magma_secret_12345

// Di .env.example (di-commit)
MAGMA_SECRET_KEY=your_secret_key_here

// Di .gitignore
.env

// Di controller
$secret = env('MAGMA_SECRET_KEY'); // ✅ Dari env
```

### 12.4 Client-Side vs Server-Side
**Yang Saya Pahami:**

**❌ WRONG ARCHITECTURE:**
```
Browser → MAGMA API
(Secret Key di JavaScript = BAHAYA!)
```

**✅ CORRECT ARCHITECTURE:**
```
Browser → Laravel Backend → MAGMA API
(Secret Key aman di server .env)
```

**Alasan:**
- Client-side code bisa dilihat siapa saja (View Source)
- Secret Key di client = orang lain bisa pakai
- Token di client = rate limit kita bisa exhausted orang lain

### 12.5 Rate Limiting
**Yang Saya Pahami:**

**Batas:**
- Login: **1 request per jam** per credential
- API calls: **Lihat dokumentasi** (akan dijelaskan saat briefing)

**Jika Melebihi:**
- Request ditolak dengan HTTP 429 (Too Many Requests)
- Harus tunggu sampai window reset

**Strategi:**
```php
// 1. Cache token (jangan login terus)
Cache::remember('token', 3300, fn() => $this->login());

// 2. Cache data (jangan request terus)
Cache::remember('volcanos', 300, fn() => $this->fetchVolcanos());

// 3. JANGAN polling < 3 detik
// ❌ SALAH:
while(true) {
    $data = $api->get(); // Tiap detik = BANNED!
    sleep(1);
}

// ✅ BENAR:
// Polling minimal 3 detik, lebih baik 5-10 menit via cache
```

### 12.6 Caching Requirements
**Yang Saya Pahami:**
- **WAJIB** implementasi caching
- **DILARANG** polling < 3 detik
- Cache bisa pakai: Redis, Memcached, file, database

**Strategi Caching:**
```php
// Token: Cache 55 menit (di bawah 1 jam)
Cache::remember('magma_token', 3300, ...);

// List volcanos: Cache 5 menit
Cache::remember('volcanos_list', 300, ...);

// Volcano detail: Cache 3 menit
Cache::remember("volcano_{$id}", 180, ...);

// VAR (Volcanic Activity Report): Cache 10 menit
Cache::remember('var_reports', 600, ...);
```

### 12.7 Logging dan Monitoring
**Yang Saya Pahami:**
- Panitia **mencatat** semua penggunaan API:
  - Alamat IP
  - Waktu akses
  - Endpoint yang diakses
  - App ID yang digunakan
  
**Artinya:**
- Panitia bisa lihat siapa yang abuse API
- Panitia bisa lihat siapa yang terlalu banyak request
- Panitia bisa lihat siapa yang akses endpoint tidak resmi

**Implikasi:**
- Gunakan API secara bertanggung jawab
- Jangan coba-coba hack
- Ikuti aturan rate limiting

### 12.8 Larangan Pengujian Keamanan
**Yang Saya Pahami:**

**DILARANG:**
- ❌ Scanning (Nmap, Nikto, dll)
- ❌ Fuzzing (input random untuk cari bug)
- ❌ Brute force (coba-coba password)
- ❌ Penetration testing (ethical hacking)
- ❌ Akses endpoint tidak terdokumentasi
- ❌ Bypass autentikasi/otorisasi
- ❌ SQL injection attempt
- ❌ XSS attempt
- ❌ DDoS/DoS

**Sanksi:**
- **DISKUALIFIKASI**
- **Tindakan hukum** (UU ITE)

**Jika Menemukan Bug:**
- ✅ Lapor ke panitia (private, dalam 24 jam)
- ❌ JANGAN eksploitasi
- ❌ JANGAN sebar ke publik
- ✅ Dapat penghargaan (tidak diskualifikasi)

### 12.9 Pelaporan Kerentanan
**Yang Saya Pahami:**

**Jika Menemukan Bug MAGMA API:**
1. **Lapor ke panitia** via kanal resmi (private message)
2. **Dalam 24 jam** sejak ditemukan
3. **Jangan** exploit lebih lanjut
4. **Jangan** beritahu tim lain
5. **Jangan** publikasikan

**Isi Laporan:**
- Deskripsi bug/vulnerability
- Endpoint/bagian sistem yang affected
- Langkah reproduksi (step-by-step)
- Waktu penemuan

**Reward:**
- Tidak diskualifikasi
- Mungkin dapat penghargaan khusus

### 12.10 Security Requirements Aplikasi
**Yang Saya Pahami:**

**1. No Credentials in Code**
```bash
# Cek history Git
git log --all --full-history --source -- .env

# Jika ada: Wajib clean history + lapor panitia
```

**2. HTTPS Mandatory**
- Deploy harus pakai HTTPS
- SSL certificate (Let's Encrypt gratis)
- HTTP redirect ke HTTPS

**3. Input Validation**
```php
// Laravel validation
$request->validate([
    'email' => 'required|email',
    'name' => 'required|string|max:255',
    'file' => 'required|file|mimes:jpg,png|max:2048'
]);
```

**4. File Upload Security**
```php
// Whitelist, bukan blacklist
$allowed = ['jpg', 'png', 'pdf'];
if (!in_array($ext, $allowed)) {
    throw new Exception('File type not allowed');
}

// Rename file
$filename = Str::random(40) . '.' . $ext;

// Store outside webroot
Storage::disk('private')->put($filename, $file);
```

**5. No Admin Function Without Auth**
```php
// routes/web.php
Route::middleware(['auth'])->group(function () {
    Route::post('/admin/delete', ...); // ✅ Protected
});

// ❌ JANGAN INI:
Route::post('/admin/delete', ...); // ❌ Tanpa auth
```

**6. Dependency Audit**
```bash
composer audit
npm audit

# Lampirkan hasil di SECURITY_AUDIT.md
```

### 12.11 Pemeriksaan Keamanan Finalis
**Yang Saya Pahami:**
- Panitia periksa **kode sumber** finalis
- Jika ada **temuan kritis**: Wajib diperbaiki sebelum penilaian akhir
- Jika tidak diperbaiki: **Pengurangan nilai 7%**

**Temuan Kritis (contoh):**
- Secret Key di kode
- SQL injection vulnerability
- Tidak ada input validation
- File upload tanpa validation
- Admin panel tanpa auth

### 12.12 Aspek Keamanan dalam Penilaian
**Yang Saya Pahami:**
- Keamanan = **7%** dari 20% (aspek Fungsionalitas)
- Artinya: 35% dari aspek Fungsionalitas & Kualitas Teknis
- Penting: Security bukan tambahan, tapi **requirement**

---

## 📌 BAGIAN 13: AKURASI INFORMASI KEBENCANAAN

### 13.1 Atribusi Wajib
**Yang Saya Pahami:**
Setiap halaman WAJIB ada:

```html
<footer>
    <p>Sumber: MAGMA Indonesia, PVMBG</p>
    <p>Terakhir Diperbarui: 8 Des 2026 14:30 WIB</p>
    <p>⚠️ Aplikasi ini BUKAN kanal peringatan resmi PVMBG</p>
</footer>
```

**Jika Tidak Ada:**
- Minimal: Pengurangan nilai
- Maksimal: **DISKUALIFIKASI**

### 13.2 Larangan Modifikasi Status
**Yang Saya Pahami:**

**DILARANG:**
```php
// ❌ Jangan ubah status
if ($volcano['earthquake_count'] > 100) {
    $volcano['status'] = 'WASPADA'; // ❌ SALAH!
}

// ❌ Jangan interpretasi
if ($volcano['status'] == 'NORMAL' && $volcano['last_eruption'] == 'today') {
    $volcano['my_prediction'] = 'DANGEROUS'; // ❌ SALAH!
}
```

**BOLEH:**
```php
// ✅ Tampilkan apa adanya
return [
    'name' => $volcano['name'],
    'status' => $volcano['status'], // Asli dari MAGMA
    'level' => $volcano['level'],
    'source' => 'MAGMA Indonesia, PVMBG'
];

// ✅ Visualisasi (tidak ubah nilai)
$color = match($volcano['status']) {
    'NORMAL' => 'green',
    'WASPADA' => 'yellow',
    'SIAGA' => 'orange',
    'AWAS' => 'red'
};
```

### 13.3 Cache Management
**Yang Saya Pahami:**

**WAJIB:**
- Tampilkan timestamp cache
- Jangan claim data lama sebagai real-time

```blade
@if($data['source'] == 'cache')
    <div class="alert alert-warning">
        ⚠️ Data dari cache: {{ $data['cached_at']->diffForHumans() }}
        (API sedang tidak tersedia)
    </div>
@endif

<p>Status: {{ $data['status'] }}</p>
<p class="text-sm text-gray-500">
    Data per: {{ $data['timestamp']->format('d M Y H:i') }} WIB
</p>
```

### 13.4 Logo dan Branding
**Yang Saya Pahami:**

**DILARANG:**
- ❌ Pakai logo PVMBG seolah aplikasi resmi
- ❌ Pakai logo Badan Geologi
- ❌ Pakai logo Kementerian ESDM
- ❌ Claim sebagai "Portal Resmi PVMBG"

**BOLEH:**
- ✅ Mention "Data dari MAGMA Indonesia, PVMBG"
- ✅ Link ke magma.esdm.go.id
- ✅ Attribution di footer

### 13.5 Verifikasi Data Finalis
**Yang Saya Pahami:**
- Panitia cocokkan data aplikasi vs data resmi MAGMA
- Jika ada yang **tidak sesuai**: **Tidak memenuhi syarat penilaian**

**Checklist:**
- [ ] Status gunung api sesuai MAGMA
- [ ] Level aktivitas sesuai MAGMA
- [ ] Timestamp update ditampilkan
- [ ] Atribusi PVMBG ada
- [ ] Disclaimer "bukan kanal resmi" ada

---

## 📌 BAGIAN 14: PENGGUNAAN AI

### 14.1 Diperbolehkan
**Yang Saya Pahami:**
- ✅ ChatGPT, Claude, GitHub Copilot, dll untuk coding
- ✅ AI untuk dokumentasi
- ✅ AI untuk testing
- ✅ AI untuk debugging
- ✅ AI untuk desain

### 14.2 Kewajiban Disclosure
**Yang Saya Pahami:**
Wajib sebutkan di DOCUMENTATION.md:

```markdown
## AI Tools Used

- **GitHub Copilot**: Code completion dan suggestion
- **ChatGPT-4**: Dokumentasi dan debugging
- **Claude**: Arsitektur design consultation
- **DALL-E**: Icon dan asset generation
```

### 14.3 Tanggung Jawab
**Yang Saya Pahami:**
- Tim **bertanggung jawab penuh** atas kode (termasuk dari AI)
- Harus paham semua kode (siap jelaskan saat presentasi)
- Harus cek keamanan kode AI-generated
- Harus cek lisensi kode AI-generated

### 14.4 Bukan Plagiarisme
**Yang Saya Pahami:**
- Pakai AI = **BUKAN** plagiarisme ✅
- Copy project orang lain = **ADALAH** plagiarisme ❌

### 14.5 Presentasi Final
**Yang Saya Pahami:**
- Finalis wajib bisa **jelaskan setiap bagian kode**
- Juri bisa tanya: "Jelaskan fungsi ini"
- Tidak boleh jawab: "Saya tidak tahu, dari AI"

**Persiapan:**
- Review semua kode sebelum submit
- Pahami logic setiap fungsi
- Latihan explain ke teman

---

## 📌 BAGIAN 15: KOMPONEN PERANGKAT LUNAK

### 15.1 Open Source Requirement
**Yang Saya Pahami:**
Semua komponen yang **jadi bagian aplikasi** WAJIB open source:
- ✅ Framework (Laravel, React, Vue)
- ✅ Library (Axios, Lodash, Moment.js)
- ✅ Database (MySQL, PostgreSQL, MongoDB)
- ✅ Runtime (PHP, Node.js, Python)

### 15.2 Proprietary yang Boleh
**Yang Saya Pahami:**
Tools **development only** boleh proprietary:
- ✅ IDE (VS Code, PhpStorm, IntelliJ)
- ✅ OS (Windows, macOS)
- ✅ Design tools (Figma, Adobe XD, Photoshop)
- ✅ AI assistant (GitHub Copilot, ChatGPT)
- ✅ Compiler (jika proprietary)

### 15.3 Platform SDK
**Yang Saya Pahami:**
SDK yang **diwajibkan platform** boleh:
- ✅ iOS SDK (untuk iOS app)
- ✅ Android Platform API (untuk Android app)
- ✅ Windows API (untuk Windows app)

### 15.4 Layanan Runtime Proprietary
**Yang Saya Pahami:**
Layanan runtime proprietary **hanya boleh** jika:
1. Ada alternatif open source yang bisa diintegrasikan, ATAU
2. Dapat approval tertulis dari panitia

**Contoh:**
```
❌ Google Maps API → Ganti: Leaflet + OpenStreetMap ✅
❌ Firebase FCM → Ganti: Laravel Echo + Pusher (self-hosted) ✅
❌ AWS S3 → Ganti: MinIO (self-hosted) atau local storage ✅
```

### 15.5 Request Approval
**Yang Saya Pahami:**
Jika **harus** pakai proprietary:
1. Kirim request ke panitia (via email/WA)
2. Jelaskan kenapa harus pakai
3. Jelaskan kenapa tidak ada alternatif open source
4. Tunggu approval **tertulis**

**Format Request:**
```
To: Panitia MAGMA API Hackathon
Subject: Request Approval - Google Maps API

Dear Panitia,

Tim HADASAN ingin meminta approval untuk menggunakan Google Maps API
karena:
1. Leaflet + OpenStreetMap tidak support fitur X
2. Fitur X critical untuk aplikasi kami
3. Tidak ada alternatif open source untuk fitur X

Mohon approval.

Terima kasih,
Tim HADASAN
```

### 15.6 Daftar Komponen
**Yang Saya Pahami:**
Wajib lampirkan `DEPENDENCIES.md` dengan:
- Nama package
- Versi
- Sumber (npm, composer, CDN)
- Jenis lisensi

**Panitia bisa:**
- Minta klarifikasi
- Minta demo alternatif
- Reject jika tidak comply

---

## 📌 BAGIAN 16: SANKSI (RINCI)

### 16.1 Tingkat Pelanggaran
**Yang Saya Pahami:**

**Ringan → Teguran:**
- Request sedikit melebihi rate limit (tidak sengaja)
- Komunikasi kurang sopan di grup
- Keterlambatan minor (beberapa menit)

**Sedang → Pembatasan Akses:**
- Request berlebihan melebihi rate limit (berulang)
- Credential bocor pertama kali
- Gunakan library proprietary tanpa approval

**Berat → Diskualifikasi:**
- Pemalsuan identitas
- Plagiarisme
- Credential bocor kedua kali
- Pengujian keamanan (scanning, hacking)
- Status gunung api diubah
- Penyalahgunaan API untuk harm

### 16.2 Proses Sanksi
**Yang Saya Pahami:**
1. Panitia deteksi pelanggaran (via logging/laporan)
2. Panitia evaluasi tingkat pelanggaran
3. Panitia beri sanksi sesuai tingkat
4. Keputusan panitia **final** (tidak bisa banding)

---

## 📌 BAGIAN 17: KETENTUAN PENUTUP

### 17.1 Persetujuan Otomatis
**Yang Saya Pahami:**
- Dengan **mendaftar** = dianggap **setuju** semua aturan
- Tidak bisa claim "tidak tahu" atau "tidak baca"

### 17.2 Hal yang Belum Diatur
**Yang Saya Pahami:**
- Jika ada situasi tidak diatur di dokumen ini
- Panitia yang akan tentukan
- Keputusan panitia final

### 17.3 Perubahan Ketentuan
**Yang Saya Pahami:**
- Panitia bisa ubah ketentuan jika diperlukan
- Perubahan akan diinfokan via kanal resmi
- Peserta wajib comply dengan perubahan

### 17.4 Keputusan Final
**Yang Saya Pahami:**
- Semua keputusan penyelenggara dan juri **final**
- Tidak bisa diganggu gugat
- Tidak bisa banding

---

## 🎯 KESIMPULAN PEMAHAMAN TOTAL

Saya memahami bahwa MAGMA API Hackathon 2026 adalah kompetisi yang:

1. **Sangat Terstruktur**: Aturan detail dan spesifik
2. **Ketat pada Keamanan**: Secret Key, HTTPS, audit, dll
3. **Ketat pada Akurasi**: Status tidak boleh diubah, atribusi wajib
4. **Fair dan Transparan**: Kriteria penilaian jelas
5. **Mengutamakan Open Source**: Semua komponen wajib open source
6. **Tegas pada Pelanggaran**: Diskualifikasi jika melanggar

**Strategi Menang:**
1. **Patuhi SEMUA aturan** (terutama keamanan & akurasi)
2. **Fokus pada Impact** (25% bobot terbesar)
3. **Fallback Mechanism** sebagai USP (20% inovasi)
4. **Integrasi API Optimal** (20% pemanfaatan)
5. **Kode Berkualitas & Aman** (20% fungsionalitas)
6. **Dokumentasi Lengkap** (15% keberlanjutan)

**Risiko Terbesar:**
- ❌ Secret Key bocor → Diskualifikasi
- ❌ Status gunung api diubah → Diskualifikasi
- ❌ Plagiarisme → Diskualifikasi
- ❌ Library proprietary tanpa izin → Diskualifikasi
- ❌ Pengujian keamanan API → Diskualifikasi + hukum

**Tim HADASAN siap! 🔥**

---

*Dokumen ini membuktikan pemahaman lengkap saya terhadap SEMUA aturan dari awal sampai akhir.*

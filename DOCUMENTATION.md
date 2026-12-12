# SIAGA MAGMA - Dokumentasi Aplikasi
## Tim HADASAN - MAGMA API Hackathon 2026

---

## 1. Nama dan Deskripsi Aplikasi

**Nama**: Siaga MAGMA

**Deskripsi Singkat**:
Siaga MAGMA adalah aplikasi web peringatan dini bencana vulkanik yang memberikan informasi real-time tentang status gunung api di Indonesia kepada masyarakat umum. Aplikasi ini mengintegrasikan data resmi dari MAGMA Indonesia (PVMBG) dengan antarmuka yang intuitif dan mudah digunakan, serta dilengkapi dengan fallback mechanism untuk memastikan ketersediaan informasi bahkan saat sumber data mengalami gangguan.

**Target Pengguna**:
- **Primer**: Masyarakat yang tinggal di sekitar gunung api aktif
- **Sekunder**: BPBD (Badan Penanggulangan Bencana Daerah), relawan, dan pemangku kepentingan kebencanaan

---

## 2. Permasalahan yang Diselesaikan

### Masalah Utama:
1. **Akses Informasi Terbatas**: Masyarakat di sekitar gunung api tidak mendapat informasi real-time tentang status aktivitas vulkanik secara mudah dan cepat.

2. **Kesenjangan Literasi Kebencanaan**: Banyak masyarakat tidak tahu apa yang harus dilakukan ketika status gunung api berubah.

3. **Ketergantungan pada Satu Sumber**: Jika website resmi MAGMA mengalami gangguan atau overload, masyarakat kehilangan akses ke informasi kritis.

4. **Visualisasi Data Kompleks**: Data kebencanaan dari sumber resmi sering kali terlalu teknis untuk dipahami masyarakat awam.

### Solusi yang Ditawarkan:
Siaga MAGMA menyediakan:
- Dashboard monitoring status gunung api dengan visualisasi yang mudah dipahami
- Peta interaktif dengan radius bahaya dan lokasi Pos Pengamatan
- Panduan tindakan konkret untuk setiap level aktivitas (Level I-IV)
- **Fallback mechanism** yang memastikan data tetap tersedia bahkan saat API MAGMA bermasalah
- Informasi jalur evakuasi dan kontak darurat Pos PGA

---

## 3. Fitur Utama dan Cara Kerja

### Fitur Utama:

#### A. Dashboard Monitoring Real-time
- Menampilkan status terkini semua gunung api aktif di Indonesia
- Color-coded berdasarkan level aktivitas (Normal/Waspada/Siaga/Awas)
- Update timestamp untuk transparansi data
- Badge indikator sumber data (Live/Cache/Historical)

#### B. Peta Interaktif (Leaflet.js + OpenStreetMap)
- Visualisasi lokasi gunung api, Pos Pengamatan (PGA), dan posisi pengguna
- Radius bahaya dinamis berdasarkan level aktivitas
- Kalkulasi jarak real-time (pengguna ke gunung, pengguna ke POS PGA)
- Routing ke Pos PGA terdekat via Google Maps

#### C. Panduan Tindakan Berbasis Level
- Panduan konkret untuk setiap level status (I: Normal, II: Waspada, III: Siaga, IV: Awas)
- Infografis poster visual untuk edukasi masyarakat
- Checklist tas siaga darurat (interaktif)
- Rekomendasi mitigasi berdasarkan lokasi pengguna

#### D. **Fallback Mechanism (Unique Selling Point)**
**Primary Source (Live API)**:
- Request data dari MAGMA API real-time
- Simpan data berhasil ke cache dengan timestamp

**Secondary Source (Cache)**:
- Jika API gagal, gunakan cache terbaru (< 24 jam)
- Tampilkan banner peringatan "Sumber data bermasalah - Menampilkan data terakhir tersimpan"
- User tetap bisa akses informasi critical

**Tertiary Source (Historical)**:
- Jika cache terlalu lama (> 24 jam), gunakan data historis
- Transparansi penuh ke user tentang status data

#### E. Status Band & Metrics
- Ringkasan status yang mudah dipindai (scannable)
- Metrics penting: Status level, radius bahaya, arah angin, pembaruan terakhir
- Notifikasi visual perubahan status

#### F. Emergency Contact & Routes
- Kontak Pos Pengamatan Gunung Api (PGA) dengan one-tap call
- Routing otomatis ke Pos PGA terdekat
- Informasi jalur evakuasi

### Cara Kerja:

```
[User Browser]
      ↓
[Siaga MAGMA Frontend - Blade/JS]
      ↓
[Laravel Backend API Endpoints]
      ↓ (dengan fallback mechanism)
[MAGMA Indonesia API - PVMBG]
```

**Flow Detail**:
1. Frontend request data ke Laravel backend (`/api/volcanoes`)
2. Backend cek cache (5 menit TTL)
3. Jika cache expired/kosong:
   - Authenticate ke MAGMA API (token dicache 55 menit)
   - Request data dari MAGMA API
   - Simpan response ke cache (primary)
   - Simpan backup ke cache persistent (secondary, 24 jam)
   - Return data ke frontend
4. Jika MAGMA API gagal:
   - Fallback ke cache terbaru
   - Return dengan flag `source: 'cache'`
5. Frontend render data:
   - Display sesuai status level (color, warning, panduan)
   - Update peta dengan lokasi & radius
   - Show banner jika data dari cache/historical
6. LocalStorage sebagai fallback tertiary di client-side

---

## 4. Pemanfaatan dan Integrasi API MAGMA

### Endpoints yang Digunakan:

| Endpoint | Method | Auth | Purpose | Frekuensi |
|----------|--------|------|---------|-----------|
| `/api/login/stakeholder` | POST | App ID + Secret | Authentication | 1x per jam (cached 55 min) |
| `/api/v2/volcano/list` | GET | Bearer Token | Daftar semua gunung api + koordinat | 5 menit (cached) |
| `/api/v2/volcano/list/status-date` | GET | Bearer Token | Status & tanggal berlaku per gunung | 5 menit (cached) |
| `/api/v2/volcano/var` | GET | Bearer Token | Laporan aktivitas terbaru semua gunung | 5 menit (cached) |
| `/api/v2/volcano/var/{code}` | GET | Bearer Token | Riwayat laporan per gunung | On-demand |
| `/api/public/geohazard/my-location` | GET | Public | Cek lokasi vs zona bahaya | On-demand |

### Strategi Integrasi:

#### Authentication:
- Login dilakukan **hanya dari Laravel backend**
- Token disimpan di cache server (NEVER di frontend/localStorage)
- Automatic token refresh sebelum expired

#### Rate Limiting Compliance:
- **Login**: Maksimal 1x per jam → Token di-cache 55 menit
- **API Calls**: Maksimal 60 per menit, 5000 per hari → Cache data 5 menit
- **Polling Minimum**: Tidak pernah < 3 detik (kami cache 5 menit)

#### Caching Strategy:
```php
// Token caching (55 minutes)
Cache::remember('magma_token', 3300, fn() => $authService->login());

// Data caching (5 minutes primary, 24 hours backup)
Cache::remember('volcanos_list', 300, function() {
    $data = $magmaApi->getVolcanoes();
    Cache::put('volcanos_backup', $data, 86400); // Backup for fallback
    return $data;
});
```

#### Error Handling:
- **429 Too Many Requests**: Respect `Retry-After` header, fallback ke cache
- **401/403 Unauthorized**: Re-authenticate, retry once
- **500/502/503 Server Error**: Fallback ke cache immediately
- **Timeout**: Retry 3x with exponential backoff, then fallback

#### Data Attribution (COMPLIANT):
Setiap response dari MAGMA API kami tampilkan dengan attribution:
```json
{
  "data": [...],
  "source": "MAGMA Indonesia, PVMBG",
  "timestamp": "2026-12-12T10:30:00Z",
  "data_source": "live" // or "cache" or "historical"
}
```

---

## 5. Teknologi yang Digunakan

### Backend:
| Technology | Version | License | Purpose |
|------------|---------|---------|---------|
| **Laravel** | 13.17 | MIT | PHP Framework |
| **PHP** | 8.5 | PHP License | Runtime |
| **Guzzle HTTP** | 8.7.0 | MIT | HTTP Client untuk MAGMA API |
| **SQLite** | 3.x | Public Domain | Database (development) |
| **Laravel Sanctum** | 4.5.0 | MIT | API Authentication (future) |

### Frontend:
| Technology | Version | License | Purpose |
|------------|---------|---------|---------|
| **Blade Templates** | - | MIT (Laravel) | Server-side rendering |
| **Leaflet.js** | 1.9.4 | BSD-2-Clause | Interactive maps |
| **OpenStreetMap** | - | ODbL | Map tiles data |
| **Vanilla JavaScript** | ES6+ | - | Frontend logic |
| **Tailwind CSS** | 4.0 | MIT | Styling (via Vite) |
| **Vite** | 8.0 | MIT | Build tool |

### Infrastructure & Deployment:
- **Hosting**: (TBD - Railway/Fly.io/Heroku)
- **SSL/HTTPS**: Let's Encrypt / Platform-provided
- **Database (Production)**: SQLite atau MySQL 8.0 (GPL v2)
- **Cache**: File cache (Laravel default) atau Redis (optional)

### Development Tools (tidak termasuk dalam deliverable):
- Laravel Herd (Local development environment)
- VS Code (Code editor)
- GitHub Copilot (AI coding assistant - disclosed)
- Git (Version control)

### Semua teknologi yang menjadi bagian aplikasi adalah **OPEN SOURCE** sesuai ketentuan kompetisi.

---

## 6. Petunjuk Instalasi dan Penggunaan

### A. Persyaratan Sistem:
- PHP 8.3 atau lebih tinggi
- Composer 2.x
- Node.js 18+ dan npm (untuk build frontend)
- SQLite (included) atau MySQL 8.0+

### B. Instalasi (Development):

#### 1. Clone Repository
```bash
git clone https://github.com/IkhsanDimas/magma.git
cd magma
```

#### 2. Install Dependencies
```bash
# Backend dependencies
composer install

# Frontend dependencies  
npm install
```

#### 3. Environment Configuration
```bash
# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Edit .env dan tambahkan credential MAGMA API:
# MAGMA_APP_ID=your_app_id_here
# MAGMA_APP_SECRET=your_secret_key_here
```

#### 4. Database Setup
```bash
# Create SQLite database (if not exists)
touch database/database.sqlite

# Run migrations
php artisan migrate
```

#### 5. Build Frontend Assets
```bash
npm run build
```

#### 6. Run Development Server
```bash
php artisan serve
```

Akses aplikasi di: `http://localhost:8000`

### C. Instalasi (Production):

#### 1. Deploy ke Hosting Platform (contoh: Railway)
```bash
# Push ke Git repository
git push origin main

# Configure environment variables di platform:
MAGMA_API_BASE_URL=https://vsi.esdm.go.id/data
MAGMA_APP_ID=<your_actual_app_id>
MAGMA_APP_SECRET=<your_actual_secret>
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-domain.railway.app
```

#### 2. Run Migrations
```bash
php artisan migrate --force
```

#### 3. Optimize
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### D. Penggunaan Aplikasi:

#### Untuk Masyarakat Umum:
1. Buka aplikasi di browser
2. Izinkan akses lokasi (GPS) atau pilih lokasi manual
3. Lihat status gunung api terdekat
4. Baca panduan tindakan sesuai level aktivitas
5. Simpan kontak Pos PGA untuk darurat

#### Untuk BPBD / Relawan:
1. Monitor dashboard untuk melihat status semua gunung api
2. Gunakan peta interaktif untuk koordinasi
3. Download poster panduan untuk disebarkan ke masyarakat
4. Gunakan routing feature untuk navigasi ke Pos PGA

---

## 7. Link Repository

**GitHub Repository**: https://github.com/IkhsanDimas/magma

**Live Demo** (akan diupdate setelah deployment): 
- Development: http://localhost:8000
- Production: (TBD)

**Video Demonstrasi**: (akan diupdate setelah recording)

---

## 8. Keamanan dan Compliance

### Security Measures:
✅ No credentials in source code (all in .env)
✅ .env file ignored by Git
✅ HTTPS mandatory for production
✅ Input validation on all user inputs
✅ CSRF protection (Laravel default)
✅ SQL injection prevention (Eloquent ORM)
✅ XSS prevention (Blade escaping)
✅ Rate limiting compliance
✅ Token stored server-side only (never in frontend)

### Competition Compliance:
✅ Backend-only API access (no frontend direct call to MAGMA)
✅ Attribution "MAGMA Indonesia, PVMBG" on every page
✅ Disclaimer "BUKAN kanal resmi PVMBG" visible
✅ Status not modified from MAGMA source
✅ All dependencies open source
✅ Lisensi documented

---

## 9. Testing

### Test Coverage:
- Unit Tests: Service layer, helper functions
- Feature Tests: API endpoints, authentication, fallback mechanism
- Target Coverage: 70%+

### Run Tests:
```bash
php artisan test
php artisan test --coverage
```

---

## 10. Roadmap dan Pengembangan Lanjutan

### Phase 2 (Q1 2027):
- Mobile app (React Native)
- Push notifications untuk perubahan status
- User accounts & volcano favorites
- Multi-language (English, Javanese, Sundanese)

### Phase 3 (Q2 2027):
- Community features (forum, laporan warga)
- WhatsApp bot integration
- Advanced visualization (3D terrain, lava flow simulation)

### Phase 4 (Q3 2027):
- Machine Learning untuk prediksi trend
- Evacuation route optimization dengan traffic data
- Integration dengan sistem early warning BMKG
- API terbuka untuk integrasi dengan sistem pemda

---

## 11. Tim Pengembang

**Tim HADASAN** - MAGMA API Hackathon 2026

- **Ikhsan** (Ketua Tim) - Backend Developer & System Architect
- **Hakim** - Frontend Developer & UI/UX Designer
- **Firzi** - Quality Assurance & Data Integration

---

## 12. Lisensi

Hak ekonomi aplikasi dialihkan kepada PVMBG - Badan Geologi - Kementerian ESDM sesuai ketentuan MAGMA API Hackathon 2026.

Hak moral sebagai pencipta tetap melekat pada Tim HADASAN.

---

## 13. Kontak dan Dukungan

**Repository Issues**: https://github.com/IkhsanDimas/magma/issues

**Competition**: MAGMA API Hackathon 2026
**Organizer**: PVMBG (Pusat Vulkanologi dan Mitigasi Bencana Geologi)

---

**Last Updated**: 12 Desember 2026
**Documentation Version**: 1.0

# MAGMA API HACKATHON 2026 - COMPLETE RULES & GUIDELINES

## EXECUTIVE SUMMARY

Penyelenggara: PVMBG (Pusat Vulkanologi dan Mitigasi Bencana Geologi) - Badan Geologi - Kementerian ESDM

Tema: Pengembangan solusi digital untuk mendukung ketangguhan masyarakat terhadap bencana geologi (Geological Disaster Resilience)

Format: Remote Hackathon (3 hari pengembangan)

Target: Mahasiswa D1/D3/D4/S1 se-Indonesia

---

## CRITICAL POINTS - MUST READ

### PERUBAHAN PENTING dari Poster

Ukuran Tim: 2-5 orang (BUKAN 2-4 seperti di poster)

Status Tim Anda: 3 orang VALID, bisa tambah maksimal 2 orang lagi

### DEAL BREAKERS (Langsung Diskualifikasi)

1. Plagiarisme atau klaim hasil karya orang lain
2. Menyebarkan kredensial API ke luar tim
3. Melakukan penetration testing pada sistem MAGMA
4. Menampilkan status bencana yang tidak sesuai dengan data resmi
5. Secret Key/Token terekspos publik (2x = diskualifikasi)
6. Pemalsuan identitas atau data pendaftaran

### HAK KEKAYAAN INTELEKTUAL

SANGAT PENTING: Dengan ikut kompetisi, tim WAJIB mengalihkan hak ekonomi hasil karya ke PVMBG. Artinya:

- PVMBG bisa gunakan, kembangkan, ubah, distribusi aplikasi kalian
- Hak moral tetap pada kalian (nama kalian tetap tercantum sebagai pencipta)
- Kalian TIDAK bisa komersialkan aplikasi ini tanpa izin PVMBG
- Harus tanda tangan surat pernyataan pengalihan hak

---

## TIMELINE LENGKAP & DELIVERABLES

### Phase 1: Pendaftaran (6-9 Desember 2026)

Platform: Google Form

Data yang dibutuhkan:
- Identitas semua anggota + bukti status mahasiswa
- Nama tim
- Asal perguruan tinggi
- Deskripsi singkat ide/rencana aplikasi

ACTION: Siapkan draft ide sebelum daftar

---

### Phase 2: Technical Briefing (10 Desember 2026)

WAJIB HADIR - Sangat Krusial

Apa yang akan didapat:
- App ID & Secret Key (kredensial API)
- Dokumentasi API lengkap
- Detail batas penggunaan API
- Kriteria penilaian detail
- Sesi tanya jawab teknis

Kick-off resmi pengembangan dimulai

---

### Phase 3: Development Sprint (10-13 Desember 2026)

Durasi: 3 hari penuh (remote)

Akses yang diberikan:
- API MAGMA dengan autentikasi
- Bearer token (didapat dari login dengan App ID/Secret Key)
- Dokumentasi endpoint

DEADLINE SUBMISSION: Akhir 14 Desember 2026 (sebelum penilaian dimulai)

---

### Phase 4: Penilaian (14 Desember 2026)

- Juri evaluasi semua submission
- 6 tim terbaik dipilih sebagai finalis
- Finalis dihubungi secara resmi

---

### Phase 5: Grand Final (15 Desember 2026)

Lokasi: Holiday Inn Bandung

Format:
- Presentasi + demo aplikasi
- Q&A dengan juri
- Pengumuman pemenang

OPSI ONLINE TERSEDIA:
- Tim luar Bandung bisa presentasi via video conference
- Harus koordinasi & dapat persetujuan panitia dulu
- Tidak mengurangi hak dapat hadiah
- Mekanisme penyerahan hadiah dikoordinasikan terpisah

---

## SUBMISSION REQUIREMENTS (WAJIB LENGKAP)

### 1. Kode Sumber Aplikasi

Format: ZIP atau link repository (GitHub/GitLab)

Wajib include:
- Semua source code
- File konfigurasi
- .env.example (JANGAN .env asli dengan secret)
- README.md dengan petunjuk instalasi
- Dependencies list (package.json, requirements.txt, dll)

CRITICAL SECURITY RULES:
- JANGAN commit Secret Key atau Token ke repository
- JANGAN hardcode credentials di code
- Gunakan environment variables
- Include .gitignore yang proper
- Cek history commit, jangan ada secret tersimpan di history

---

### 2. Aplikasi yang Bisa Dijalankan

Format bisa berupa:
- Web app (deployed link + source)
- Mobile app (APK/IPA + source)
- Desktop app (executable + source)
- Kombinasi platform

Harus bisa didemonstrasikan langsung

---

### 3. Dokumentasi Aplikasi

File: DOCUMENTATION.md atau README.md

Wajib mencakup:

#### a. Identitas Aplikasi
- Nama aplikasi
- Tagline/deskripsi singkat
- Target pengguna

#### b. Problem Statement
- Permasalahan bencana geologi apa yang diselesaikan?
- Siapa yang terdampak?
- Mengapa solusi ini penting?

#### c. Fitur Utama
- List semua fitur dengan penjelasan
- Screenshot/mockup setiap fitur
- User flow diagram (jika ada)

#### d. Cara Kerja Aplikasi
- Arsitektur sistem (diagram)
- Alur data dari API ke user
- Teknologi yang digunakan

#### e. Pemanfaatan API MAGMA

SANGAT PENTING - Bobot 20%

- Endpoint apa saja yang digunakan?
- Bagaimana data diproses?
- Frekuensi request & caching strategy
- Contoh request/response

#### f. Tech Stack

Detail lengkap:
- Backend: framework, database, hosting
- Frontend: framework, library
- Mobile: platform, tools
- External services: peta, notifikasi, analytics, dll

#### g. Petunjuk Instalasi

Step-by-step:

```
1. Clone repository
2. Install dependencies
3. Setup environment variables
4. Run migrations (jika ada)
5. Start development server
```

#### h. Daftar Komponen & Dependensi (WAJIB)

Format table:

| Nama | Versi | Lisensi | Kegunaan |
|------|-------|---------|----------|
| React | 18.2.0 | MIT | Frontend framework |
| Express | 4.18.0 | MIT | Backend server |
| Leaflet | 1.9.0 | BSD-2-Clause | Peta interaktif |

Semua komponen WAJIB open source dengan lisensi jelas

#### i. Penggunaan AI Assistant (jika ada)
- AI tools apa yang digunakan? (ChatGPT, Copilot, dll)
- Untuk apa saja? (generate code, debugging, dokumentasi)

#### j. Hasil Security Scan

WAJIB melampirkan:
- Output dari npm audit / pip-audit / OWASP Dependency-Check
- Penjelasan jika ada vulnerability
- Proof of mitigation untuk critical/high vulnerabilities

---

### 4. Video Demo Aplikasi

Spesifikasi:
- Durasi: 3-5 menit (recommended)
- Format: MP4, MOV, atau link YouTube/Drive
- Resolusi minimal: 720p

Konten wajib:
- Opening: Nama tim, aplikasi, tagline
- Problem statement (30 detik)
- Demo live fitur-fitur utama (2-3 menit)
- Pemanfaatan API MAGMA (highlight)
- Penutup: dampak & call to action

Tips:
- Gunakan screen recording tool (OBS, Loom)
- Tambahkan narasi/voice over
- Background music (optional, jangan terlalu keras)
- Subtitle untuk clarity

---

### 5. Repository Link

Jika menggunakan GitHub/GitLab:
- Repository public atau private (berikan akses ke panitia)
- README.md yang informatif
- Commit history yang jelas
- Branching strategy yang rapi

---

## SECURITY & TECHNICAL REQUIREMENTS - SUPER CRITICAL

### API Access Rules

#### 1. Kredensial & Authentication

Yang akan diterima:
- 1 pasang App ID dan Secret Key per tim
- Valid selama masa kompetisi (10-14 Des, finalis sampai 15 Des)

Cara kerja autentikasi:

```
1. Login dengan App ID + Secret Key
   POST /api/auth/login
   Body: { "appId": "xxx", "secretKey": "yyy" }

2. Dapat Bearer Token
   Response: { "token": "zzz..." }

3. Gunakan token di setiap request
   Header: Authorization: Bearer zzz...

4. Token valid sampai kredensial dinonaktifkan
```

#### 2. Rate Limiting

Batas penggunaan (cek dokumentasi saat briefing):
- Login API: Maksimal 1x per jam (jangan sampai kehabisan)
- Data API: X request per menit, Y request per hari
- Request berlebih = ditolak sistem

WAJIB IMPLEMENT:
- Caching: Simpan response untuk kurangi request
- NO POLLING: Jangan request berulang < 3 detik interval
- Token reuse: Simpan token, jangan login terus-menerus

#### 3. Penyimpanan Credentials - CRITICAL

DILARANG KERAS:

```javascript
// JANGAN SEPERTI INI
const SECRET_KEY = "rahasia123"; // hardcoded
const API_TOKEN = "abc123xyz"; // di client-side code

// JANGAN commit ke GitHub
// JANGAN di file HTML/JavaScript yang public
```

CARA YANG BENAR:

```javascript
// Server-side (Node.js example)
require('dotenv').config();
const SECRET_KEY = process.env.MAGMA_SECRET_KEY;
const APP_ID = process.env.MAGMA_APP_ID;

// .env file (JANGAN di-commit)
MAGMA_APP_ID=your_app_id_here
MAGMA_SECRET_KEY=your_secret_key_here

// .env.example (DI-commit untuk dokumentasi)
MAGMA_APP_ID=your_app_id_here
MAGMA_SECRET_KEY=your_secret_key_here
```

.gitignore WAJIB ada:

```
.env
.env.local
*.pem
*.key
secrets/
```

#### 4. Architecture Rules

DILARANG:
- API call dari client-side (browser/mobile app langsung)
- Secret Key atau token di JavaScript frontend
- Credentials di localStorage/sessionStorage

WAJIB:
- Semua API call lewat YOUR backend server
- Client → Your Server → MAGMA API
- Backend menyimpan credentials & token
- Frontend hanya terima data yang sudah diproses

Contoh arsitektur:

```
[Mobile/Web App] 
      ↓ HTTPS
[Your Backend Server] ← simpan secret key & token
      ↓ HTTPS + Bearer Token
[MAGMA API]
```

#### 5. Credential Leak Response

Jika Secret Key/Token ketahuan publik:
- Langsung lapor ke panitia (< 24 jam)
- Panitia cabut credentials lama
- Tim dapat 1x replacement
- Kebocoran ke-2 = DISKUALIFIKASI

---

### Aplikasi Security Requirements

#### 1. HTTPS Mandatory
- Semua aplikasi demo harus HTTPS
- No mixed content (HTTP resources di HTTPS page)

#### 2. Input Validation

Semua input user WAJIB validasi:
- Sanitize HTML input (prevent XSS)
- Validasi format (email, phone, dll)
- Limit panjang input
- Whitelist allowed characters

File upload (jika ada):
- Validasi file type (cek magic bytes, bukan hanya extension)
- Limit file size
- Store di isolated directory
- Scan for malware (jika bisa)

#### 3. No Public Admin Access

DILARANG:
- Admin panel tanpa login
- File upload endpoint tanpa auth
- Database management UI yang public

#### 4. Dependency Security Scan

WAJIB dilakukan & lampirkan hasil:

Node.js:
```bash
npm audit
# atau
npm audit --production
```

Python:
```bash
pip install pip-audit
pip-audit
```

Alternatif: OWASP Dependency-Check

Output wajib dilampirkan di dokumentasi

Jika ada Critical/High vulnerability:
- Perbaiki sebelum submit (update package)
- Atau jelaskan kenapa tidak bisa fix & mitigasinya

#### 5. Code Security Checklist

- No hardcoded passwords/keys
- No SQL injection vulnerability
- No XSS vulnerability
- Proper error handling (jangan expose stack trace)
- Session management secure (jika ada user login)
- CORS properly configured

---

### Data Accuracy Requirements

Ini SUPER PENTING - Kesalahan bisa didiskualifikasi

#### 1. Attribution WAJIB

Setiap tampilan data bencana HARUS ada:

```
Sumber: MAGMA Indonesia, PVMBG
Terakhir diperbarui: [timestamp]

Ini bukan kanal peringatan resmi PVMBG.
Untuk informasi resmi kunjungi magma.esdm.go.id
```

Lokasi attribution:
- Di setiap halaman yang tampilkan data
- Di footer aplikasi
- Di about/info page

#### 2. Status Bencana WAJIB AKURAT

DILARANG:
- Mengubah level aktivitas gunung api
- Menafsir ulang status (misal: "Normal" jadi "Aman")
- Prediksi status masa depan ditampilkan sebagai status resmi
- Menampilkan "data terkini" padahal cache lama

WAJIB:
- Status persis seperti dari API
- Jika cache, tampilkan timestamp cache
- Disclaimer jika data bukan real-time

Contoh tampilan yang benar:

```
Gunung Merapi
Status: WASPADA (Level II)
Terakhir diperbarui: 10 Des 2026, 14:30 WIB

Sumber: MAGMA Indonesia, PVMBG
Data ini di-cache dan diperbarui setiap 5 menit.
```

Contoh yang SALAH (bisa diskualifikasi):

```
Gunung Merapi
Status: AMAN (SALAH - Mengubah interpretasi)
Prediksi besok: Normal (SALAH - Ini bukan dari API)
```

#### 3. Logo & Branding

DILARANG:
- Pakai logo PVMBG/Badan Geologi/Kementerian ESDM
- Buat kesan aplikasi adalah layanan resmi pemerintah
- Nama aplikasi yang menyesatkan (misal: "MAGMA Resmi")

BOLEH:
- Mention "Powered by MAGMA API"
- Link ke website resmi MAGMA
- Logo aplikasi sendiri

---

### Prohibited Actions - BACA BAIK-BAIK

Melakukan ini = DISKUALIFIKASI + Potensi tuntutan hukum

#### DILARANG - Security Testing

- Penetration testing sistem MAGMA
- Port scanning
- Fuzzing / brute force
- SQL injection attempts
- XSS attempts on MAGMA
- Akses endpoint yang tidak didokumentasikan
- Bypass authentication/authorization

Jika menemukan vulnerability SECARA TIDAK SENGAJA:

1. JANGAN eksploitasi lebih lanjut
2. Langsung lapor ke panitia (rahasia, jangan di grup)
3. Laporan max 24 jam setelah ketemu
4. Jangan beritahu siapapun sampai panitia bilang sudah fixed

Benefit laporan vulnerability:
- Tidak dikenai sanksi
- Potensi dapat apresiasi khusus dari panitia

#### DILARANG - API Abuse

- Request berlebihan (DDoS-like behavior)
- Pakai credentials tim lain
- Daftar multiple tim untuk dapat lebih banyak API quota
- Share credentials ke luar tim

#### DILARANG - Content

- Plagiarisme (copy paste code/app orang lain)
- Claim hasil karya orang lain
- Gunakan data MAGMA untuk hal ilegal
- Menyebarkan informasi bencana yang menyesatkan

---

## KRITERIA PENILAIAN & STRATEGI

### Breakdown Penilaian (Total 100%)

#### 1. Relevansi & Dampak (25%)

Apa yang dinilai:
- Seberapa relevan dengan ketangguhan bencana geologi?
- Apakah solusi benar-benar bisa menyelamatkan nyawa?
- Target pengguna jelas dan realistis?
- Skalabilitas: bisa digunakan di seluruh Indonesia?

Strategi menang:
- Fokus pada real problem yang dihadapi masyarakat
- Tunjukkan user research atau data pendukung
- Demonstrasi konkret: "Jika digunakan di X, bisa selamatkan Y nyawa"
- Story telling yang kuat tentang dampak sosial

Contoh strong pitch:

"1 dari 3 korban tsunami tidak terima peringatan dini. Aplikasi kami memastikan peringatan sampai ke nelayan di laut yang tidak punya akses TV/radio melalui SMS otomatis berbasis lokasi GPS."

#### 2. Inovasi & Kreativitas (20%)

Apa yang dinilai:
- Seberapa unik solusinya?
- Ada fitur yang belum ada di tempat lain?
- Pendekatan kreatif dalam menyampaikan informasi?
- UX yang innovative?

Strategi menang:
- Jangan buat clone aplikasi existing
- Cari angle unik: gamifikasi, AR/VR, voice assistant, dll
- Kombinasi data novel (misal: MAGMA + cuaca + topografi)
- Interaksi yang engaging

Ide inovatif:
- Gamifikasi edukasi bencana untuk anak-anak
- AR untuk simulasi evakuasi dari lokasi real user
- Chatbot AI yang bisa jawab pertanyaan bencana
- Community-driven early warning dengan verifikasi AI

#### 3. Pemanfaatan & Integrasi API MAGMA (20%)

Apa yang dinilai:
- Berapa banyak endpoint digunakan?
- Seberapa integral API dengan aplikasi? (bukan sekedar tampil data)
- Data processing yang smart
- Kombinasi data MAGMA dengan sumber lain

Strategi menang:
- Gunakan multiple endpoints (gunung api + gempa + gerakan tanah)
- Lakukan processing: agregasi, filtering, correlation
- Visualisasi data yang menarik (grafik, peta heat map)
- Real-time atau near-real-time update
- Caching yang smart (balance freshness vs quota)

Dokumentasi kuat:

```markdown
## Pemanfaatan API MAGMA

### Endpoints yang Digunakan:
1. /api/v1/gunungapi - Daftar gunung api & status
2. /api/v1/gempa - Data gempa terkini
3. /api/v1/gerakan-tanah - Potensi longsor

### Data Processing:
- Agregasi 500+ gunung api berdasarkan provinsi
- Risk scoring berdasarkan kombinasi jarak + status + historis
- Push notification trigger otomatis saat status naik

### Update Strategy:
- Polling setiap 5 menit untuk data critical
- Cache 1 jam untuk data historis
- Webhook (jika disediakan) untuk real-time alert
```

#### 4. Fungsionalitas & Kualitas Implementasi Teknis (20%)

Breakdown:
- Keamanan: 7% (dari 20%)
- Functionality: 7%
- Code quality: 6%

Apa yang dinilai:
- Aplikasi berjalan tanpa bug?
- Fitur lengkap dan berfungsi baik?
- Code clean, terstruktur, maintainable?
- Security best practices?
- Performance (loading time, responsive)?

Strategi menang:
- Testing menyeluruh sebelum submit
- Handle error dengan graceful
- Loading state & skeleton screen
- Responsive design (mobile + desktop)
- Clean code: proper naming, comments, structure
- No hardcoded values
- Security checklist terpenuhi semua

Code Quality Checklist:
- Linter setup (ESLint, Pylint)
- Consistent code style
- No console.log in production
- Error handling di setiap function
- Input validation
- Environment variables untuk config
- Proper git commit messages

#### 5. Keberlanjutan & Potensi Pengembangan (15%)

Apa yang dinilai:
- Apakah aplikasi bisa di-maintain & develop lanjut?
- Dokumentasi lengkap?
- Tech stack yang sustainable?
- Roadmap masa depan jelas?

Strategi menang:
- Dokumentasi super lengkap
- Code modular & scalable
- Open source tech stack (wajib)
- Clear architecture diagram
- Proposal fitur masa depan

Tambahkan di dokumentasi:

```markdown
## Roadmap Pengembangan

### Phase 1 (Hackathon)
- Core features A, B, C
- Basic visualization
- Mobile app

### Phase 2 (1-3 bulan)
- Integrasi dengan sistem X
- Fitur notifikasi advanced
- Multi-language support

### Phase 3 (3-6 bulan)
- Machine learning untuk prediksi
- Offline mode
- Widget untuk website pemda

### Long-term Vision
- Platform nasional disaster preparedness
- Integration dengan SAR dan BNPB
- Community of 1M+ users
```

---

## TECHNICAL CONSTRAINTS & REQUIREMENTS

### Open Source Requirement - SANGAT PENTING

TIDAK BOLEH menggunakan komponen proprietary:
- Paid libraries/frameworks tanpa open source alternative
- Closed-source SDK (kecuali platform requirement: iOS/Android SDK)
- Proprietary database (MySQL OK, Oracle NOT OK)
- Paid APIs tanpa free tier atau open alternative

GRAY AREA - Perlu Approval Panitia:
- Google Maps API (alternatif: OpenStreetMap/Leaflet OK)
- Firebase (alternatif: Supabase/Appwrite OK)
- Mapbox (ada free tier, tapi ada alternatif open source)
- Twilio untuk SMS (untuk PoC boleh, long-term perlu alternative)

RECOMMENDED OPEN SOURCE STACK:

#### Backend:
- Framework: Express.js, FastAPI, Django, Laravel
- Database: PostgreSQL, MySQL, MongoDB
- Cache: Redis
- Queue: BullMQ, Celery

#### Frontend Web:
- Framework: React, Vue.js, Svelte, Angular
- UI: Tailwind CSS, Material-UI, Bootstrap
- Maps: Leaflet + OpenStreetMap
- Charts: Chart.js, Recharts, D3.js

#### Mobile:
- Framework: Flutter (best choice), React Native
- State: Riverpod, Bloc, Redux

#### Deployment:
- Frontend: Vercel, Netlify, GitHub Pages
- Backend: Railway, Render, DigitalOcean, VPS
- Database: Supabase, Railway, PlanetScale

### Lisensi yang Diperbolehkan:

- MIT
- Apache 2.0
- BSD (all variants)
- GPL/LGPL (hati-hati dengan viral clause)
- Mozilla Public License 2.0
- ISC

Cara cek lisensi package:

```bash
# Node.js
npx license-checker --summary

# Python
pip-licenses

# Manual
Cek file LICENSE di repository GitHub package
```

---

## STRATEGI PRESENTASI FINAL

### Format Presentasi (Prediksi 10-15 menit)

#### 1. Opening (1 menit)
- Salam & perkenalan tim
- Nama aplikasi + tagline catchy
- Hook: 1 kalimat powerful tentang problem

#### 2. Problem Statement (2 menit)
- Data & statistik bencana geologi Indonesia
- Real story korban atau situasi nyata
- Gap yang ada di solusi existing
- Key message: "Ini masalah serius yang belum terpecahkan"

#### 3. Solution Overview (2 menit)
- Introduce aplikasi kalian
- Key features (3-5 fitur utama saja)
- Unique value proposition
- Target users

#### 4. Demo Live (5-6 menit)

INI YANG PALING PENTING

Demo flow yang efektif:

```
Scenario: "Bayangkan kalian adalah warga di Yogyakarta..."

1. [Show] Tampilan awal aplikasi
   "Aplikasi otomatis deteksi lokasi kalian"

2. [Navigate] Ke peta gunung api
   "Kalian lihat Merapi berstatus Waspada, 20km dari lokasi"

3. [Click] Detail Gunung Merapi
   "Info lengkap aktivitas, grafik seismik, rekomendasi"

4. [Show] Notifikasi simulation
   "Ketika status naik, notifikasi otomatis masuk"

5. [Show] Fitur edukasi/evakuasi
   "Jalur evakuasi terdekat, shelter, kontak darurat"

6. [Highlight] MAGMA API integration
   "Semua data real-time dari MAGMA Indonesia"
```

Tips demo:
- Latihan 10x sebelum final
- Pakai dummy data yang menarik (kasus nyata)
- Demo di device fisik (jangan emulator lemot)
- Siapkan video backup (jika koneksi bermasalah)
- Narasi sambil navigate, jangan diam

#### 5. Technical Highlight (2 menit)
- Arsitektur sistem (diagram simpel)
- Pemanfaatan API MAGMA (endpoint + data processing)
- Tech stack & keunggulannya
- Security measures

#### 6. Impact & Sustainability (1-2 menit)
- Potential impact (berapa user, berapa nyawa)
- Roadmap pengembangan
- Partnership opportunities (Pemda, BNPB, dll)

#### 7. Closing (30 detik)
- Recap key points
- Call to action
- Terima kasih

### Q&A Preparation

Pertanyaan yang kemungkinan ditanya:

Teknis:
- "Bagaimana cara handle API rate limit?"
- "Kenapa pilih tech stack X daripada Y?"
- "Bagaimana security model aplikasi?"
- "Bagaimana cara verifikasi data akurat?"

Bisnis/Impact:
- "Siapa target user spesifik kalian?"
- "Bagaimana monetization model?" (Jawab: nonprofit/pemerintah)
- "Bagaimana cara acquire user?"
- "Apa yang membedakan dengan aplikasi X yang sudah ada?"

Pengembangan:
- "Siapa yang kode bagian X?"
- "Explain algoritma/logic di fitur Y"
- "Bagaimana maintenance jangka panjang?"
- "Butuh resource apa untuk scale up?"

Persiapan:
- Semua anggota harus bisa jawab (jangan cuma 1 orang)
- Jujur jika tidak tahu: "Belum kita eksplor, tapi rencana kami..."
- Siapkan backup answer untuk worst-case scenario

---

## SUBMISSION CHECKLIST - FINAL CHECK BEFORE SUBMIT

### Code & Repository

- Repository bersih, no junk files
- README.md lengkap & informatif
- .gitignore proper (.env, node_modules, dll)
- No secrets di commit history
- .env.example tersedia
- Semua dependencies di package.json/requirements.txt
- Code formatted & linted
- No debug code (console.log, breakpoints)

### Documentation

- DOCUMENTATION.md lengkap dengan semua section
- Petunjuk instalasi step-by-step
- Architecture diagram ada
- API MAGMA usage dijelaskan detail
- Daftar komponen & lisensi ada
- Security scan results dilampirkan
- Screenshot fitur utama
- AI usage disclosed (jika pakai)

### Application

- Aplikasi berjalan tanpa error
- Semua fitur utama functional
- Responsive di mobile & desktop
- Loading state untuk async operations
- Error handling graceful
- Data attribution tampil di semua tempat
- Status bencana akurat sesuai sumber
- No proprietary components (atau sudah approved)
- HTTPS jika deployed

### Security

- No hardcoded secrets
- API calls dari backend only
- Input validation implemented
- No critical vulnerabilities
- CORS configured properly
- Rate limiting strategy ada
- Caching implemented

### Video Demo

- Durasi 3-5 menit
- Audio clear (no background noise)
- Screen recording HD (720p+)
- Demo flow logical & engaging
- Narasi jelas
- Uploaded & link accessible

### Final Deliverable Package

```
TEAM_NAME_MAGMA_HACKATHON_2026/
├── source_code/
│   ├── backend/
│   ├── frontend/
│   ├── mobile/ (jika ada)
│   ├── .env.example
│   ├── README.md
│   └── DOCUMENTATION.md
├── security_scan/
│   ├── npm_audit.txt
│   └── dependency_check.html
├── COMPONENT_LICENSE_LIST.md
├── demo_video.mp4 (atau link)
└── SUBMISSION_INFO.txt
     ├── Tim: [nama tim]
     ├── Anggota: [daftar]
     ├── Repository: [link]
     ├── Demo App: [link jika deployed]
     └── Contact: [email ketua tim]
```

---

## DEVELOPMENT SPRINT TIMELINE - 3 HARI

### Day 1 - Kamis, 10 Desember 2026

#### Morning (08:00 - 12:00)

08:00 - 10:00 | Technical Briefing (WAJIB HADIR SEMUA)
- Catat API credentials
- Download dokumentasi
- Tanya semua yang perlu ditanya

10:00 - 12:00 | Sprint Planning
- Review ide berdasarkan dokumentasi API
- Finalisasi fitur list (prioritas: MVP dulu)
- Assign roles per anggota
- Setup tools (GitHub, Trello/Notion, communication)

#### Afternoon (13:00 - 18:00)

13:00 - 15:00 | Design & Architecture
- Wireframe UI/UX (low-fi cukup)
- Architecture diagram
- Database schema
- API integration strategy

15:00 - 18:00 | Setup & Initial Development
- Init repositories
- Setup development environment
- Backend: API integration skeleton
- Frontend: Basic routing & layout

#### Evening (19:00 - 22:00)

19:00 - 21:00 | Core Development
- Backend: Implement API authentication
- Frontend: Implement key pages
- Test API connection

21:00 - 22:00 | Daily Standup
- Review progress
- Identify blockers
- Adjust plan for Day 2

TARGET EOD: API connected, basic app structure done

---

### Day 2 - Jumat, 11 Desember 2026

#### Morning (08:00 - 12:00)

08:00 - 10:00 | Feature Development Sprint 1
- Backend: Core endpoints implementation
- Frontend: Data fetching & display
- Mobile: Main screens

10:00 - 12:00 | Feature Development Sprint 2
- Backend: Business logic
- Frontend: Interactive features
- Database operations

#### Afternoon (13:00 - 18:00)

13:00 - 15:00 | Feature Development Sprint 3
- Implement visualization (maps, charts)
- Notification system
- Caching strategy

15:00 - 17:00 | Integration Testing
- End-to-end testing
- Fix critical bugs
- Performance tuning

17:00 - 18:00 | Mid-Sprint Review
- Demo internal
- Feature complete check (80% done?)
- Prioritize remaining work

#### Evening (19:00 - 24:00) - CRUNCH TIME

19:00 - 22:00 | Finish Core Features
- Complete semua MVP features
- Polish UI
- Fix known bugs

22:00 - 24:00 | Prepare for Day 3
- Code cleanup
- Start documentation
- Security check awal

TARGET EOD: All core features done & working

---

### Day 3 - Sabtu, 12-13 Desember 2026

#### Saturday Morning (08:00 - 12:00)

08:00 - 10:00 | Bug Fixing & Polish
- Fix all known bugs
- UI/UX polish
- Edge case handling

10:00 - 12:00 | Testing & Security
- Full testing (semua flow)
- Run security scan (npm audit, dll)
- Fix critical vulnerabilities
- Verify data accuracy

#### Saturday Afternoon (13:00 - 18:00)

13:00 - 15:00 | Documentation Sprint
- Complete DOCUMENTATION.md
- README.md enhancement
- Component license list
- Security scan results

15:00 - 17:00 | Video Demo Production
- Write script
- Record screen
- Add narration
- Edit & polish

17:00 - 18:00 | Deployment
- Deploy to production (Vercel, Railway, dll)
- Test deployed app
- Fix deployment issues

#### Saturday Evening (19:00 - 23:00)

19:00 - 21:00 | Final Polish
- Last-minute fixes
- Documentation review
- Demo video final check

21:00 - 23:00 | Submission Preparation
- Prepare submission package
- Zip semua files
- Upload demo video
- Double-check checklist

23:00 | BUFFER TIME (jangan last-minute)

---

#### Sunday, 13 Desember 2026

00:00 - 10:00 | BUFFER DAY
- Last-minute fixes if needed
- Sleep (at least 4 hours)
- Mental preparation

10:00 - 20:00 | Submission & Review
- Submit aplikasi
- Confirm submission diterima
- Siap-siap presentasi final

TARGET: Submit BEFORE midnight 13 Desember

---

## RISK MANAGEMENT & CONTINGENCY

### High-Risk Scenarios & Mitigation

#### 1. API Down / Slow

Risk: API MAGMA tidak responsive saat development

Mitigation:
- Buat mock data dari dokumentasi
- Implement fallback mechanism
- Save sample responses untuk testing
- Develop offline-first jika memungkinkan

#### 2. Credentials Leaked

Risk: Secret key ter-commit ke GitHub public

Mitigation:
- Setup .gitignore dari awal
- Gunakan environment variables
- Pre-commit hook untuk cek secrets
- Tim kudu tahu cara revert commit + force push

#### 3. Technical Blocker

Risk: Stuck di bug/problem teknis

Mitigation:
- Time-box debugging (max 2 jam)
- Ask panitia via channel resmi
- Pivot to alternative approach
- Simplify fitur if necessary

#### 4. Tim Conflict / Communication

Risk: Miscommunication, merge conflict, role confusion

Mitigation:
- Daily standup pagi & malam
- Clear branching strategy (feature branches)
- Code review before merge
- Designated conflict resolver (ketua tim)

#### 5. Deadline Crunch

Risk: Tidak selesai tepat waktu

Mitigation:
- MVP-first approach (fitur penting dulu)
- 20% buffer time di timeline
- Siap sacrifice nice-to-have features
- Parallel work streams

#### 6. Final Presentation Issue

Risk: Demo gagal di final, koneksi bermasalah

Mitigation:
- Record backup demo video (high quality)
- Test di berbagai devices
- Prepare offline demo version
- Backup slides di USB drive

---

## COMMUNICATION CHANNELS

### Dengan Panitia

- Official: Via channel yang diberikan saat briefing
- Response time: Expect 24-48 jam (jangan last-minute)
- Untuk: Technical questions, approval requests, vulnerability report

### Dalam Tim

Rekomendasi tools:
- Daily communication: WhatsApp/Telegram group
- Task management: Trello, Notion, GitHub Projects
- Code: GitHub/GitLab (pull requests + reviews)
- Design: Figma (collaborative)
- Docs: Google Docs (collaborative writing)
- Video call: Google Meet, Zoom (for standups)

Daily standup format:
- What I did yesterday
- What I'll do today
- Any blockers?
- 15 menit max

---

## WINNING FACTORS - WHAT MAKES A CHAMPION

### Technical Excellence

- Clean, maintainable code
- Proper architecture
- Security-first mindset
- Performance optimized
- Well-documented

### Impact Focus

- Solve real problem
- Clear target users
- Measurable impact
- Scalable solution

### Presentation Skills

- Engaging storytelling
- Smooth demo
- Confident Q&A
- Professional delivery

### Innovation

- Unique approach
- Creative features
- Smart data utilization
- User-centric design

### Team Collaboration

- Clear roles
- Good communication
- Shared ownership
- Mutual support

---

## IMMEDIATE ACTION ITEMS

### Before Registration Closes (9 Des 2026)

- Finalisasi anggota tim (2-5 orang)
- Sepakati nama tim
- Siapkan bukti status mahasiswa semua anggota
- Draft ide aplikasi (1 paragraf cukup)
- DAFTAR via Google Form

### Before Technical Briefing (10 Des 2026)

- Setup GitHub organization/repo
- Install development tools semua anggota
- Baca dokumentasi preliminary (jika ada)
- Assign preliminary roles
- Setup communication channels

### During Technical Briefing (10 Des 2026)

- SEMUA anggota WAJIB hadir
- Catat App ID & Secret Key (simpan aman)
- Download dokumentasi
- Screenshot important info
- Tanya semua pertanyaan teknis
- Minta clarification kriteria penilaian

---

## LESSONS & BEST PRACTICES

### From Previous Hackathons

DO's:
- Start simple, iterate fast
- MVP first, features later
- Commit often, deploy early
- Sleep at least 4-5 hours per night
- Test on real devices
- Document as you go (jangan akhir)

DON'Ts:
- Don't over-engineer
- Don't add features last-minute
- Don't skip testing
- Don't work in silos (communicate)
- Don't ignore security
- Don't submit last-minute (always buffer)

---

## RESOURCES & REFERENCES

### Official Resources

- MAGMA Website: https://magma.esdm.go.id
- API Documentation: (akan diberikan saat briefing)
- Official communication channel: (TBA)

### Technical Learning

API Integration:
- REST API basics
- Bearer token authentication
- Rate limiting handling
- Caching strategies

Security:
- OWASP Top 10
- Secure credential storage
- Input validation
- Dependency management

Maps & Visualization:
- Leaflet.js tutorial
- OpenStreetMap API
- Chart.js documentation
- D3.js examples

### Design Inspiration

- Dribbble: emergency/disaster apps
- Behance: government apps UI
- Real apps: BMKG, BNPB

---

## APPENDIX: HKI & LEGAL

### Hak Kekayaan Intelektual - Detailed

Yang Dialihkan ke PVMBG:
- Hak ekonomi (commercial rights)
  - Hak untuk gunakan aplikasi
  - Hak untuk develop lebih lanjut
  - Hak untuk ubah/modify
  - Hak untuk gandakan
  - Hak untuk distribusikan

Yang Tetap Milik Tim:
- Hak moral (moral rights)
  - Nama kalian tetap tercantum sebagai pencipta
  - Hak atas integritas karya
  - Hak untuk dikenal sebagai pencipta

Implikasi Praktis:
- Kalian bisa cantumkan di portfolio
- Kalian bisa sebut di CV/LinkedIn
- Kalian TIDAK bisa jual/komersialkan sendiri
- Kalian TIDAK bisa larang PVMBG gunakan aplikasi
- PVMBG bisa integrasikan ke sistem resmi mereka
- PVMBG bisa develop jadi layanan nasional

Surat Pernyataan:
- Akan diminta tanda tangan semua anggota
- Kemungkinan di atas materai
- Scan & upload atau tanda tangan fisik saat final

Komponen Third-Party:
- Library/framework open source tetap ikut lisensi aslinya
- Misal: React tetap MIT, kalian tidak bisa alihkan itu
- Makanya wajib dokumentasikan semua komponen

---

## FINAL REMINDERS

### Critical Success Factors

1. API Integration done right - 20% bobot
2. Impact story yang kuat - 25% bobot
3. Demo yang smooth - bisa jadi game changer
4. Security compliance - non-negotiable
5. Data accuracy - salah = diskualifikasi

### Common Pitfalls to Avoid

- Under-estimate security requirements
- Ignore data attribution
- Over-complicate technical solution
- Poor time management
- Weak presentation

### Success Mindset

- Focus on impact, not just tech
- Solve real problems, not imaginary ones
- Simple solution done well > complex solution done poorly
- Team collaboration > individual heroics
- Persistence > perfection

---

## LET'S WIN THIS

Tim sudah siap:
- 3 anggota (ideal size)
- Rules & requirements jelas
- Timeline terstruktur
- Strategi menang ready

Next Steps:
1. DAFTAR SEKARANG (6-9 Des)
2. Setup tools & environment
3. Brainstorm ide final
4. Hadir di briefing (10 Des)
5. EXECUTE WITH EXCELLENCE

---

Good luck, Team

Remember: Ini bukan hanya lomba, ini kesempatan:
- Berkontribusi untuk keselamatan Indonesia
- Networking dengan pemerintah
- Portfolio project yang powerful
- Experience yang unforgettable

Let's build something that saves lives

---

Document Version: 1.0
Last Updated: [Date when you save this]
Prepared by: [Your Team Name]

---

## QUICK REFERENCE CARD

### Speed Reference

Registration: 6-9 Des via Google Form
Briefing: 10 Des (WAJIB)
Development: 10-13 Des (3 hari)
Submission Deadline: 14 Des 2026
Final: 15 Des @ Holiday Inn Bandung (atau online)

Team Size: 2-5 orang (you: 3 OK)
Current Status: Ready to register

Critical Rules:
- No secrets in code
- No penetration testing
- No inaccurate disaster data
- No proprietary components (unless approved)
- All open source
- Security scan mandatory
- Attribution wajib

Scoring:
- Relevansi & Dampak: 25%
- Inovasi: 20%
- API Integration: 20%
- Technical Quality: 20% (Security: 7%)
- Sustainability: 15%

Emergency Contact:
- Panitia: [via official channel]
- Internal: [your team communication]

---

END OF DOCUMENT

Save this file. Read multiple times. Share with team. WIN THE HACKATHON

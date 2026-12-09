# MAGMA API HACKATHON 2026 - ACTION PLAN

## CURRENT STATUS

Tanggal: 8 Desember 2026
Timeline: Pendaftaran ditutup 9 Desember 2026 (BESOK!)
Tim: 3 anggota (sudah memenuhi syarat)

---

## PHASE 1: URGENT - SEBELUM PENDAFTARAN DITUTUP (9 DESEMBER)

### Prioritas 1: Finalisasi Tim (HARI INI)

#### A. Konfirmasi Anggota Tim

Checklist:
- [ ] Konfirmasi 3 anggota sudah final (atau akan tambah 1-2 orang?)
- [ ] Tentukan ketua tim (sebagai contact person resmi dengan panitia)
- [ ] Kumpulkan data semua anggota:
  - [ ] Nama lengkap
  - [ ] NIM
  - [ ] Program studi
  - [ ] Universitas
  - [ ] Nomor HP
  - [ ] Email
  - [ ] Scan Kartu Mahasiswa / KTM

#### B. Assign Preliminary Roles

Untuk 3 anggota, distribusi ideal:

Anggota 1 (Ketua Tim):
- Role: Full-Stack Lead / Backend Specialist
- Responsibility: API integration, backend logic, koordinasi tim
- Skills needed: Node.js/Python, database, API handling

Anggota 2:
- Role: Frontend Developer / UI-UX Designer
- Responsibility: User interface, user experience, responsive design
- Skills needed: React/Vue/Flutter, CSS, design tools

Anggota 3:
- Role: Data Analyst / QA & Documentation
- Responsibility: Data processing, testing, dokumentasi, presentasi
- Skills needed: Data visualization, testing, technical writing

Decision to make:
- [ ] Siapa ketua tim?
- [ ] Siapa handle backend?
- [ ] Siapa handle frontend?
- [ ] Siapa handle dokumentasi & presentasi?

---

### Prioritas 2: Brainstorming Ide Aplikasi (HARI INI)

Pendaftaran memerlukan "deskripsi singkat ide/rencana aplikasi"

#### A. Pilih Fokus Bencana

Opsi berdasarkan scope kompetisi:
1. Gunung Api (Volcanic Activity Monitoring)
2. Gempa Bumi & Tsunami
3. Gerakan Tanah & Longsor
4. Kombinasi/Komprehensif (semua jenis bencana geologi)

Recommendation: Pilih 1-2 fokus untuk MVP, bukan semua

#### B. Pilih Target User

Siapa yang akan pakai aplikasi?
1. Masyarakat umum di daerah rawan bencana
2. Pemerintah daerah / BPBD
3. Relawan / Tim SAR
4. Pelajar / Edukasi masyarakat
5. Wisatawan (untuk daerah wisata rawan bencana)

Decision: Fokus ke target user mana?

#### C. Tentukan Unique Value Proposition

Apa yang membedakan aplikasi kalian dari yang sudah ada?

Contoh angle:
- Gamifikasi edukasi bencana untuk anak SD-SMP
- Real-time alert berbasis GPS dengan jalur evakuasi
- Community-driven early warning system
- AR simulation untuk latihan evakuasi
- Voice assistant untuk lansia yang tidak bisa baca
- Dashboard untuk pemda dengan risk analytics

Brainstorming question:
- Masalah spesifik apa yang belum terpecahkan?
- Siapa yang paling butuh solusi ini?
- Kenapa existing solution belum cukup?

#### D. Draft Ide untuk Pendaftaran

Format yang dibutuhkan (1 paragraf):

```
[Nama Aplikasi] adalah aplikasi [platform] yang [apa yang dilakukan]
untuk [target user]. Aplikasi ini mengatasi masalah [problem statement]
dengan fitur utama [2-3 fitur kunci]. Memanfaatkan API MAGMA untuk
[bagaimana gunakan data], aplikasi ini akan [dampak yang diharapkan].
```

Contoh:

```
SafeZone adalah aplikasi mobile yang memberikan peringatan dini bencana
geologi berbasis lokasi untuk masyarakat di daerah rawan bencana.
Aplikasi ini mengatasi masalah lambatnya informasi sampai ke masyarakat
dengan fitur notifikasi real-time, peta interaktif zona bahaya, dan
panduan evakuasi terdekat. Memanfaatkan API MAGMA untuk data gunung api
dan gempa bumi terkini, aplikasi ini akan membantu menyelamatkan nyawa
melalui informasi yang cepat dan akurat.
```

Task:
- [ ] Tulis draft ide aplikasi (1 paragraf)
- [ ] Review bersama tim
- [ ] Finalisasi untuk pendaftaran

---

### Prioritas 3: Pendaftaran (SEBELUM 9 DESEMBER MALAM)

#### A. Siapkan Data untuk Google Form

Data yang kemungkinan diminta:
- Nama tim
- Nama ketua tim + contact (HP & email)
- Data semua anggota (nama, NIM, prodi, universitas)
- Asal perguruan tinggi
- Deskripsi singkat ide aplikasi (dari step sebelumnya)
- Upload KTM / bukti mahasiswa (PDF/gambar)

#### B. Submit Pendaftaran

Link: Scan QR code di poster atau tunggu link dari panitia

Checklist:
- [ ] Isi semua field dengan benar
- [ ] Double check nama dan NIM (jangan sampai typo)
- [ ] Upload bukti mahasiswa yang jelas
- [ ] Screenshot konfirmasi pendaftaran
- [ ] Simpan nomor registrasi / confirmation (jika ada)

#### C. Follow Up

- [ ] Cek email konfirmasi
- [ ] Join channel komunikasi resmi (jika ada link)
- [ ] Simpan kontak panitia

---

## PHASE 2: PERSIAPAN SEBELUM TECHNICAL BRIEFING (8-9 DESEMBER)

### Prioritas 4: Setup Development Environment

#### A. Tools & Software yang Harus Diinstall SEMUA Anggota

Essential Tools:
- [ ] Git (untuk version control)
- [ ] Code editor (VS Code recommended)
- [ ] Node.js & npm (jika pakai JavaScript)
- [ ] Python & pip (jika pakai Python)
- [ ] Database client (PostgreSQL/MongoDB compass)
- [ ] API testing tool (Postman/Insomnia)
- [ ] Browser developer tools

Platform Specific:
Backend:
- [ ] Framework yang dipilih (Express/FastAPI/Django/Laravel)
- [ ] Database local (PostgreSQL/MySQL/MongoDB)

Frontend Web:
- [ ] Framework yang dipilih (React/Vue/Angular)
- [ ] UI library (Tailwind/Material-UI)

Mobile:
- [ ] Flutter SDK + Android Studio / Xcode
- [ ] Device emulator atau physical device untuk testing

#### B. Setup Collaboration Tools

Version Control:
- [ ] Buat GitHub/GitLab organization atau repository
- [ ] Semua anggota punya akun dan akses
- [ ] Setup branch protection rules
- [ ] Install git di semua laptop

Project Management:
- [ ] Setup Trello board / Notion workspace / GitHub Projects
- [ ] Buat board dengan columns: Backlog, To Do, In Progress, Review, Done
- [ ] Template card untuk task

Communication:
- [ ] WhatsApp/Telegram group untuk daily communication
- [ ] Google Meet/Zoom account untuk video calls
- [ ] Shared Google Drive folder untuk dokumentasi

Design:
- [ ] Figma account (untuk UI/UX design)
- [ ] Shared project untuk wireframe & mockup

#### C. Learn API Basics

Semua anggota harus paham:
- [ ] Apa itu REST API
- [ ] Cara kerja HTTP methods (GET, POST, PUT, DELETE)
- [ ] Authentication dengan Bearer token
- [ ] Cara baca dokumentasi API
- [ ] Rate limiting concept
- [ ] Caching strategy

Resources:
- MDN Web Docs: HTTP & REST API
- YouTube: REST API crash course
- Postman Learning Center

---

### Prioritas 5: Research & Competitive Analysis

#### A. Pelajari Data MAGMA

Website: https://magma.esdm.go.id

Explore:
- [ ] Jenis data apa saja yang tersedia
- [ ] Format data (JSON/XML)
- [ ] Update frequency
- [ ] Coverage area
- [ ] Kategori bencana (gunung api, gempa, gerakan tanah)

Screenshot atau catat:
- Contoh data gunung api (nama, lokasi, status)
- Contoh data gempa (magnitude, lokasi, waktu)
- Level aktivitas (Normal, Waspada, Siaga, Awas)

#### B. Analisis Kompetitor

Aplikasi existing yang serupa:
- Info BMKG (mobile app)
- MAGMA Indonesia website
- Aplikasi mitigasi bencana lokal

Catat:
- [ ] Fitur apa yang sudah ada?
- [ ] Apa kekurangannya?
- [ ] Siapa target usernya?
- [ ] Bagaimana UX/UI mereka?
- [ ] Apa yang bisa kita improve?

Tujuan: Pastikan aplikasi kalian UNIK dan lebih baik

#### C. User Research (Optional tapi Plus Point)

Jika sempat, lakukan mini survey:
- Tanya 5-10 orang: "Bagaimana kalian dapat info bencana sekarang?"
- Apa kendala mereka?
- Fitur apa yang mereka butuhkan?
- Format informasi apa yang paling mudah dipahami?

Data ini berguna untuk presentasi (tunjukkan problem based on user feedback)

---

### Prioritas 6: Technical Deep Dive

#### A. Pelajari Security Requirements

CRITICAL untuk hackathon ini:

Environment Variables:
- [ ] Cara setup .env file
- [ ] Cara load env variables di kode
- [ ] Never commit .env ke git

API Security:
- [ ] Backend sebagai proxy untuk API calls
- [ ] Cara simpan & reuse bearer token
- [ ] Rate limiting implementation

Code Security:
- [ ] Input validation basics
- [ ] SQL injection prevention
- [ ] XSS prevention
- [ ] CORS configuration

Practice:
- [ ] Buat mini project dengan .env
- [ ] Test API call dengan bearer token
- [ ] Implement simple rate limiting

#### B. Pelajari Open Source License

Penting karena semua komponen harus open source:

- [ ] Baca tentang MIT, Apache 2.0, BSD license
- [ ] Pahami GPL viral clause (hati-hati)
- [ ] Cara cek license suatu package
- [ ] Install license-checker tool

Command to remember:
```bash
# Node.js
npx license-checker --summary

# Python
pip install pip-licenses
pip-licenses
```

#### C. Setup Template Project

Buat boilerplate untuk hemat waktu saat hackathon:

Backend Template:
```
backend/
├── .env.example
├── .gitignore
├── package.json
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   │   └── magmaAPI.service.js  // API integration
│   ├── middleware/
│   └── server.js
└── README.md
```

Frontend Template:
```
frontend/
├── .env.example
├── .gitignore
├── package.json
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   │   └── api.service.js  // call backend
│   ├── utils/
│   └── App.js
└── README.md
```

Task:
- [ ] Init repository dengan struktur ini
- [ ] Setup .gitignore proper
- [ ] Install base dependencies
- [ ] Test build & run

---

## PHASE 3: PADA HARI TECHNICAL BRIEFING (10 DESEMBER)

### Prioritas 7: Technical Briefing Preparation

#### A. Yang Harus Dibawa

- [ ] Laptop semua anggota (charger!)
- [ ] Notebook & pen untuk catat
- [ ] HP untuk screenshot/foto dokumentasi
- [ ] Pastikan internet connection stable

#### B. Hal yang WAJIB Dicatat/Screenshot

CRITICAL:
- [ ] App ID (credential API)
- [ ] Secret Key (credential API)
- [ ] API base URL
- [ ] Endpoint list
- [ ] Rate limit numbers (berapa request per menit/hari)
- [ ] Token expiry time

IMPORTANT:
- [ ] Contoh request/response
- [ ] Error codes & handling
- [ ] Panitia contact info
- [ ] Channel komunikasi resmi (Telegram/Discord/Slack group)
- [ ] Submission guideline details
- [ ] Jadwal checkpoint (jika ada)

#### C. Pertanyaan untuk Ditanyakan

Technical:
1. "Apakah token akan expired? Jika ya, kapan dan bagaimana renew?"
2. "Apakah ada webhook untuk real-time notification atau harus polling?"
3. "Apakah boleh cache data? Berapa lama maksimal cache time?"
4. "Data berapa lama yang tersedia di API? (historical data)"
5. "Apakah ada sandbox/testing environment?"
6. "Format error response seperti apa?"
7. "Apakah ada CORS restriction?"

Rules & Competition:
8. "Untuk proprietary components, bagaimana proses approval?"
9. "Jika pakai external API (maps, SMS), apakah diperbolehkan?"
10. "Format submission file seperti apa? (ZIP, Git link, atau upload platform?)"
11. "Apakah ada template dokumentasi?"
12. "Bagaimana proses jika menemukan bug di API?"
13. "Apakah boleh submit update setelah deadline?"

Logistics:
14. "Untuk final presentation, berapa lama durasi?"
15. "Apakah ada dress code untuk final?"
16. "Jika online presentation, platform apa yang digunakan?"

Task:
- [ ] Buat list pertanyaan sebelum briefing
- [ ] Assign siapa yang tanya apa
- [ ] Rekam/screenshot semua jawaban

#### D. Langsung Setelah Briefing (10 Des Siang)

IMMEDIATE ACTIONS (dalam 1 jam):
- [ ] Simpan credentials di password manager (3 tempat berbeda untuk backup)
- [ ] Test API login immediately (cek credentials valid)
- [ ] Buat .env file dengan credentials
- [ ] Share API documentation ke semua anggota
- [ ] Update project structure based on API spec

SPRINT PLANNING (2-3 jam setelah briefing):
- [ ] Review ide original vs API capabilities (adjust jika perlu)
- [ ] Finalize fitur list (prioritas MVP)
- [ ] Break down tasks (backend, frontend, testing)
- [ ] Assign tasks ke masing-masing anggota
- [ ] Setup project board dengan tasks
- [ ] Commit & push initial structure
- [ ] START CODING!

---

## PHASE 4: DURING HACKATHON (10-13 DESEMBER)

Sudah ada di RULES_AND_GUIDELINES.md - section "DEVELOPMENT SPRINT TIMELINE"

Key points:
- Day 1: Setup + API integration
- Day 2: Core features development (heavy coding)
- Day 3: Testing, documentation, video demo, submission

---

## RECOMMENDED TIMELINE FOR TODAY (8 DESEMBER)

### Sore ini (13:00 - 18:00)

13:00 - 14:00 | Tim Meeting #1
- Baca RULES_AND_GUIDELINES.md bersama
- Diskusi ide aplikasi
- Voting 2-3 ide terbaik

14:00 - 15:30 | Finalisasi Ide
- Detail fitur masing-masing ide
- Pilih ide final
- Tulis draft deskripsi untuk pendaftaran

15:30 - 17:00 | Assign Roles & Setup
- Tentukan role masing-masing
- Setup GitHub repository
- Setup communication tools
- Create project board

17:00 - 18:00 | Individual Setup
- Install development tools
- Clone repository
- Test environment

### Malam ini (19:00 - 22:00)

19:00 - 20:00 | Research
- Explore MAGMA website
- Screenshot data examples
- Analisis kompetitor apps

20:00 - 21:00 | Learning
- Baca API documentation (jika ada preliminary docs)
- Review security best practices
- Practice .env setup

21:00 - 22:00 | Pendaftaran
- Final check data pendaftaran
- Submit via Google Form
- Screenshot confirmation

---

## TOMORROW (9 DESEMBER) - IF NOT REGISTERED YET

URGENT:
- [ ] 08:00 - Final check pendaftaran
- [ ] 09:00 - Submit registrasi (JANGAN SAMPAI TELAT!)
- [ ] 10:00 - Confirm registration received

Sisa hari:
- Continue learning & setup
- Prepare questions for briefing
- Create project template
- Rest & mental preparation

---

## CRITICAL SUCCESS FACTORS

Top 3 things to focus on RIGHT NOW:

1. REGISTER BEFORE DEADLINE (9 Desember)
   - Tanpa ini, tidak bisa ikut kompetisi

2. HAVE A SOLID IDE
   - Unique value proposition jelas
   - Target user defined
   - Core features identified

3. TEAM READY
   - Roles clear
   - Tools setup
   - Communication smooth

---

## QUICK DECISION TREE

### Apakah tim sudah final 3 orang atau mau cari tambahan?

Option A: Final dengan 3 orang
- Pros: Lebih mudah koordinasi, decision cepat, share revenue lebih besar
- Cons: Workload lebih berat per orang
- Action: Langsung ke brainstorming ide

Option B: Cari tambah 1-2 orang
- Pros: More skills, lighter workload
- Cons: Koordinasi lebih kompleks, harus cepat cari (deadline besok!)
- Action: Post di grup kampus/jurusan HARI INI, interview cepat malam ini

Recommendation: Jika belum ada kandidat yang jelas, GO WITH 3. Lebih baik tim kecil solid daripada tim besar tapi tidak kompak.

### Platform mana yang akan dikembangkan?

Option A: Web App
- Pros: Develop cepat, deploy mudah, accessible di semua device
- Cons: Butuh internet, no native features (GPS/notifikasi terbatas)
- Tech: React/Vue + Node.js/Python backend

Option B: Mobile App
- Pros: Native features (GPS, push notif, offline), better UX
- Cons: Develop lebih lama, perlu testing di device
- Tech: Flutter (best untuk hackathon, one code for Android & iOS)

Option C: Both (Web + Mobile)
- Pros: Maximum reach
- Cons: VERY RISKY dalam 3 hari
- Recommendation: JANGAN, kecuali tim sangat confident

Recommendation for 3-day hackathon: Web App (React + Node.js) ATAU Mobile App (Flutter). Pilih yang tim paling confident.

### Fokus bencana mana?

Recommendation:
- Primary: Gunung Api (data paling lengkap, visual menarik)
- Secondary: Gempa Bumi (complement gunung api)
- Skip for MVP: Gerakan tanah (bisa tambahkan kalau sempat)

Reasoning: Focus on doing 1-2 things VERY WELL rather than many things poorly.

---

## NEXT 24 HOURS PRIORITY

RANK 1 (MUST DO):
- [ ] Tim meeting: diskusi ide & assign roles
- [ ] Finalisasi ide aplikasi (1 paragraf)
- [ ] REGISTER sebelum 9 Desember malam

RANK 2 (SHOULD DO):
- [ ] Setup GitHub repository
- [ ] Install semua development tools
- [ ] Explore MAGMA website
- [ ] Setup communication channels

RANK 3 (NICE TO DO):
- [ ] Create project template
- [ ] Research competitor apps
- [ ] Practice API security implementation
- [ ] Mini user research

---

## CONTACT & COORDINATION

### Internal Team Check-in Schedule

Recommendation:
- Daily standup: 09:00 (pagi) & 21:00 (malam)
- Format: 15 menit max, each person share:
  1. What done
  2. What doing next
  3. Any blockers

- Weekly sync: N/A (hackathon cuma 3 hari)

### Decision Making Protocol

Small decisions (tech choices, design): Person-in-charge decides

Medium decisions (feature priority): Quick vote (majority)

Big decisions (pivot idea, drop feature): Full team agreement required

---

## EMERGENCY CONTACTS

Panitia: (will get during briefing)

Internal escalation:
- Ketua tim: [Name] - [Phone]
- Member 2: [Name] - [Phone]
- Member 3: [Name] - [Phone]

Backup plan:
- Jika ada anggota sakit/emergency: Remaining members continue
- Jika technical blocker: Ask panitia via official channel
- Jika team conflict: Ketua tim decision is final

---

## MOTIVATION & MINDSET

Remember:
- Ini hackathon, bukan production app - DONE > PERFECT
- MVP first, polish later
- Sleep matters - jangan sampai burnout
- Collaborate, don't compete within team
- Have fun! This is a learning experience

You got this! 3 hari intensive work bisa menghasilkan sesuatu yang amazing.

---

## APPENDIX: RESOURCES CHECKLIST

### Documentation to Create

Before hackathon:
- [ ] README.md (project overview)
- [ ] CONTRIBUTING.md (how to run project)
- [ ] .env.example (environment variables template)

During hackathon:
- [ ] API_INTEGRATION.md (how we use MAGMA API)
- [ ] ARCHITECTURE.md (system design)

After development:
- [ ] DOCUMENTATION.md (complete documentation for submission)
- [ ] LICENSE_LIST.md (all dependencies & licenses)
- [ ] SECURITY_SCAN.md (npm audit results)

### Code to Write

Backend:
- [ ] API authentication service
- [ ] MAGMA API integration layer
- [ ] Caching service
- [ ] Rate limiting middleware
- [ ] Error handling

Frontend:
- [ ] API service (call backend)
- [ ] State management
- [ ] UI components
- [ ] Map integration (Leaflet)
- [ ] Chart/visualization

Both:
- [ ] Input validation
- [ ] Error handling
- [ ] Loading states
- [ ] Responsive design

---

END OF ACTION PLAN

Print this. Check boxes as you go. Stay organized. Win the hackathon.

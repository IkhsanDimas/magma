# PEMBAGIAN TUGAS TIM - MAGMA API HACKATHON 2026

Berdasarkan peraturan kompetisi dan fokus aplikasi: Gunung Api + Gerakan Tanah

---

## STRUKTUR TIM (3 ORANG)

```
Ketua Tim (Backend Lead)
        |
        |-- Anggota 2 (Frontend/Mobile Lead)
        |
        |-- Anggota 3 (Data & Quality Assurance Lead)
```

---

## ANGGOTA 1: KETUA TIM & BACKEND LEAD

### A. TANGGUNG JAWAB SEBAGAI KETUA TIM

#### 1. Koordinasi & Komunikasi
- Contact person resmi dengan panitia
- Koordinator internal tim (daily standup, task distribution)
- Handle komunikasi di channel resmi kompetisi
- Manage konflik internal tim (jika ada)
- Decision maker final untuk technical choices

#### 2. Administratif
- Pastikan pendaftaran selesai tepat waktu
- Kelola timeline dan deadline
- Pastikan semua deliverables lengkap sebelum submission
- Koordinasi untuk presentasi final

#### 3. Repository Management
- Manage GitHub repository (merge conflicts, branch management)
- Review pull requests dari anggota lain
- Pastikan no secrets ter-commit
- Final check sebelum push ke GitHub

### B. TANGGUNG JAWAB TEKNIS (BACKEND)

#### 1. API Integration (CRITICAL - 20% penilaian!)
**Tanggung jawab utama:**
- Integrasi dengan MAGMA API
- Handle authentication (App ID + Secret Key → Bearer Token)
- Manage token lifecycle (store, reuse, refresh jika perlu)
- Implement rate limiting strategy (max 1 login/hour)
- Error handling untuk API calls

**Deliverables:**
```
backend/services/
├── magmaAPI.service.js
│   ├── authenticateAPI()      // Login get token
│   ├── getVolcanoes()         // List gunung api
│   ├── getVolcanoDetail(id)   // Detail gunung api
│   ├── getLandslideZones()    // Zona rawan longsor
│   └── handleRateLimit()      // Rate limit management
```

#### 2. Backend Architecture
**Setup & Structure:**
- Initialize backend project (Node.js/Python/PHP)
- Database design & setup (PostgreSQL/MongoDB)
- RESTful API endpoints untuk frontend
- Server configuration & deployment

**Tech Stack (tentukan setelah briefing):**
- Framework: Express.js / FastAPI / Django / Laravel
- Database: PostgreSQL / MongoDB
- ORM: Sequelize / Mongoose / SQLAlchemy
- Cache: Redis (optional, jika sempat)

#### 3. Business Logic
**Core features:**
- Risk calculation algorithm (berdasarkan lokasi, cuaca, historical data)
- Data processing dari MAGMA API
- Caching strategy (balance freshness vs quota)
- User location tracking (GPS integration)
- Notification trigger logic

**Contoh Algorithm:**
```javascript
function calculateLandslideRisk(location, weather, volcanoActivity) {
    // Combine multiple factors
    // Return risk score 0-100
}
```

#### 4. Security Implementation (7% dari 20% technical score!)
**CRITICAL responsibilities:**
- Environment variables setup (.env, never commit!)
- Input validation (prevent SQL injection, XSS)
- API security (CORS, rate limiting)
- Secure credential storage
- HTTPS enforcement

**Checklist keamanan:**
- [ ] No hardcoded secrets
- [ ] .env.example ada (without actual values)
- [ ] Backend sebagai proxy (client tidak langsung ke MAGMA)
- [ ] Input sanitization
- [ ] Error handling (jangan expose stack trace)

#### 5. External API Integration (jika disetujui panitia)
- BMKG API untuk data cuaca (approval required)
- Topography/elevation data
- OpenStreetMap data

### C. TIMELINE KETUA TIM & BACKEND

**Day 0 (8-9 Des - Sebelum Briefing):**
- [ ] Finalisasi pendaftaran
- [ ] Koordinasi meeting tim
- [ ] Setup development environment
- [ ] Siapkan pertanyaan untuk briefing

**Day 1 (10 Des - Technical Briefing):**
- [ ] Hadiri briefing (WAJIB - semua anggota)
- [ ] Catat App ID & Secret Key (store securely!)
- [ ] Download dokumentasi API
- [ ] Test API authentication immediately
- [ ] Sprint planning dengan tim

**Day 1 (10 Des - Afternoon/Evening):**
- [ ] Setup backend project structure
- [ ] Initialize database
- [ ] Implement API authentication
- [ ] Test API endpoints
- [ ] Create .env.example
- [ ] Commit & push initial backend

**Day 2 (11 Des - Core Development):**
- [ ] Implement all API integration services
- [ ] Build RESTful endpoints untuk frontend
- [ ] Implement risk calculation algorithm
- [ ] Database CRUD operations
- [ ] Caching implementation
- [ ] Error handling

**Day 3 (12-13 Des - Polish & Integration):**
- [ ] Integration testing dengan frontend
- [ ] Fix bugs
- [ ] Security audit (run npm audit / pip-audit)
- [ ] Performance optimization
- [ ] Deploy backend (Railway/Heroku/VPS)
- [ ] Final testing
- [ ] Help anggota lain jika ada blocker

**Day 3 (13 Des - Evening - Submission Prep):**
- [ ] Final code review
- [ ] Pastikan no secrets di repo
- [ ] API documentation lengkap
- [ ] Help compile submission package
- [ ] Final push & verify

### D. SKILLS REQUIRED

**Must have:**
- Backend programming (Node.js/Python/PHP)
- REST API concepts
- Database design (SQL/NoSQL)
- Git & GitHub
- Authentication & security basics

**Nice to have:**
- Experience dengan external API integration
- Caching strategies
- Deployment (cloud platforms)
- Algorithm design

### E. TOOLS & SOFTWARE

**Development:**
- [ ] Code editor (VS Code)
- [ ] Postman/Insomnia (API testing)
- [ ] Database client (pgAdmin/MongoDB Compass)
- [ ] Git

**Backend specific:**
- [ ] Node.js & npm / Python & pip / PHP & Composer
- [ ] Database server (PostgreSQL/MongoDB)
- [ ] Environment variable manager

---

## ANGGOTA 2: FRONTEND/MOBILE LEAD

### A. TANGGUNG JAWAB UTAMA

#### 1. User Interface & User Experience
**Design & Implementation:**
- Wireframing & mockup (Figma)
- UI implementation (responsive, mobile-first)
- User flow design
- Visual design (colors, typography, icons)
- Accessibility (basic compliance)

**Key screens:**
1. Home/Dashboard
   - Quick stats (gunung terdekat, status, gempa terakhir)
   - Personal risk indicator
   - Quick access buttons

2. Map View (CRITICAL FEATURE!)
   - Interactive map (Leaflet + OpenStreetMap)
   - Gunung api markers (color coded by status)
   - Landslide zone polygons (heatmap)
   - User location marker
   - Filter toggles

3. Volcano Detail
   - Status & level aktivitas
   - Jarak dari user
   - Historical activity chart
   - Recommendations
   - Subscribe alert button

4. Landslide Risk Calculator
   - Location input (GPS or manual)
   - Risk score visualization (0-100)
   - Risk factors breakdown
   - Recommendations

5. Alert/Notification Settings
   - Subscribe to specific volcanoes
   - Notification preferences
   - Alert history

6. Education/Info Pages
   - Tips keselamatan
   - Tanda-tanda bahaya
   - Emergency contacts

#### 2. Map Integration (HIGH PRIORITY!)
**Technology: Leaflet + OpenStreetMap**

**Features:**
- Display 127 gunung api Indonesia
- Markers dengan warna berdasarkan status:
  - Hijau: Normal (Level I)
  - Kuning: Waspada (Level II)
  - Oranye: Siaga (Level III)
  - Merah: Awas (Level IV)
- Polygon untuk zona rawan longsor
- User location tracking (GPS)
- Click marker → show info popup
- Zoom & pan controls
- Layer toggles (show/hide volcanoes, landslide zones)

**Implementation:**
```javascript
// Setup map
const map = L.map('map').setView([-2.5, 118], 5); // Indonesia center

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

// Add volcano markers
volcanoes.forEach(volcano => {
    const color = getColorByStatus(volcano.status);
    L.circleMarker([volcano.lat, volcano.lng], {color})
        .bindPopup(volcano.name)
        .addTo(map);
});
```

#### 3. Data Visualization
**Charts & Graphs:**
- Activity trend charts (Chart.js / Recharts)
- Risk score gauge/meter
- Historical incident timeline
- Statistical dashboards

#### 4. Frontend-Backend Integration
**API Communication:**
- Fetch data dari backend (bukan langsung ke MAGMA!)
- Handle loading states
- Error handling & user feedback
- Offline message (jika API down)

**Service layer:**
```javascript
// frontend/services/api.service.js
async function getVolcanoes() {
    const response = await fetch('https://your-backend.com/api/volcanoes');
    return response.json();
}
```

#### 5. Responsive Design
**Support:**
- Mobile (320px - 768px)
- Tablet (768px - 1024px)
- Desktop (1024px+)

**Testing:**
- Chrome DevTools responsive mode
- Actual mobile device testing

#### 6. Performance Optimization
- Lazy loading images
- Code splitting (jika pakai React/Vue)
- Minimize bundle size
- Fast initial load time

### B. TIMELINE FRONTEND/MOBILE

**Day 0 (8-9 Des):**
- [ ] Setup development environment
- [ ] Install framework & tools
- [ ] Buat wireframe low-fidelity (sketch di kertas OK)

**Day 1 (10 Des - After Briefing):**
- [ ] Finalisasi wireframe berdasarkan API availability
- [ ] Setup project structure
- [ ] Implement basic routing
- [ ] Create component structure
- [ ] Integrate map library (Leaflet)

**Day 2 (11 Des - Core Development):**
- [ ] Implement all main screens
- [ ] Map dengan markers & popups
- [ ] Data fetching dari backend
- [ ] Charts & visualization
- [ ] Responsive design

**Day 3 (12-13 Des - Polish):**
- [ ] Integration testing
- [ ] Bug fixes
- [ ] UI polish (colors, spacing, animations)
- [ ] Performance optimization
- [ ] Cross-browser testing
- [ ] Deploy frontend (Vercel/Netlify)

### C. SKILLS REQUIRED

**Must have:**
- HTML, CSS, JavaScript
- Frontend framework (React/Vue/Flutter)
- Responsive design
- Git & GitHub

**Nice to have:**
- UI/UX design (Figma)
- Map libraries experience
- Chart libraries
- Animation

### D. TOOLS & SOFTWARE

**Design:**
- [ ] Figma (wireframe & mockup)
- [ ] Color picker tool
- [ ] Icon library (FontAwesome / Material Icons)

**Development:**
- [ ] Code editor (VS Code)
- [ ] Browser DevTools
- [ ] Live server / hot reload

**Frontend specific:**
- [ ] Node.js & npm (jika web)
- [ ] Flutter SDK (jika mobile)
- [ ] Leaflet.js (maps)
- [ ] Chart.js / Recharts (visualization)

---

## ANGGOTA 3: DATA & QUALITY ASSURANCE LEAD

### A. TANGGUNG JAWAB UTAMA

#### 1. Data Processing & Analysis
**Data handling:**
- Process raw data dari MAGMA API
- Data transformation & formatting
- Aggregation & statistical analysis
- Data validation & cleaning

**Features:**
- Calculate distances (user location to volcano)
- Risk scoring algorithm (support backend)
- Trend analysis (historical data)
- Data export (jika diperlukan)

**Contoh:**
```javascript
function calculateDistance(lat1, lon1, lat2, lon2) {
    // Haversine formula
    // Return distance in kilometers
}

function aggregateByProvince(volcanoes) {
    // Group volcanoes by province
    // Return summary statistics
}
```

#### 2. Visualization Support
**Data for charts:**
- Prepare data format untuk Chart.js
- Time series data processing
- Geographical data for heatmaps
- Statistical summaries

#### 3. Quality Assurance & Testing (CRITICAL!)

**A. Functional Testing**
Test semua fitur:
- [ ] User dapat login/signup (jika ada auth)
- [ ] Map loading dengan benar
- [ ] Markers tampil di lokasi yang tepat
- [ ] Click marker → info muncul
- [ ] Risk calculator berfungsi
- [ ] Notification settings bisa disimpan
- [ ] Data akurat (match dengan MAGMA source)
- [ ] Loading states tampil
- [ ] Error messages jelas

**B. Security Testing**
- [ ] No secrets di client-side code
- [ ] No secrets di Git history
- [ ] HTTPS enforced
- [ ] Input validation works
- [ ] Upload file (jika ada) aman

**C. Performance Testing**
- [ ] Load time < 3 detik
- [ ] Map smooth di mobile
- [ ] No memory leaks
- [ ] API calls efficient (cached)

**D. Compatibility Testing**
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (jika ada Mac)
- [ ] Mobile browsers
- [ ] Different screen sizes

**E. Data Accuracy Testing (SUPER CRITICAL!)**
- [ ] Status gunung api sesuai sumber MAGMA
- [ ] Koordinat akurat
- [ ] Timestamp update benar
- [ ] Attribution tampil di semua tempat
- [ ] Disclaimer tampil

**Testing checklist per feature:**
```
Feature: Volcano Detail Page
- [ ] Data loaded correctly
- [ ] Status display accurate
- [ ] Distance calculation correct
- [ ] Chart renders
- [ ] Subscribe button works
- [ ] Mobile responsive
- [ ] Error handling works
```

#### 4. Documentation (CRITICAL untuk submission!)

**A. README.md**
Isi lengkap:
- Project overview
- Team members
- Tech stack
- Features list
- Installation instructions
- Usage guide
- Screenshots

**B. DOCUMENTATION.md (WAJIB untuk submission)**
Struktur lengkap:
1. Nama dan deskripsi aplikasi
2. Problem statement
3. Fitur utama & cara kerja
4. Pemanfaatan API MAGMA (detail!)
5. Tech stack & arsitektur
6. Petunjuk instalasi
7. Daftar komponen & lisensi (WAJIB!)
8. Security scan results (WAJIB!)
9. AI usage (jika pakai)

**C. API Documentation**
Document semua backend endpoints:
```
GET /api/volcanoes
Response: Array of volcano objects

GET /api/volcanoes/:id
Response: Volcano detail

POST /api/risk-calculator
Body: { lat, lng, ... }
Response: { riskScore, factors, recommendations }
```

**D. Code Comments**
- Complex logic harus ada comment
- Function documentation
- TODO/FIXME markers

#### 5. Security Audit

**Run security scans:**
```bash
# Node.js
npm audit
npm audit --production

# Python
pip install pip-audit
pip-audit

# Alternative
OWASP Dependency-Check
```

**Output wajib dilampirkan di dokumentasi!**

**Check manually:**
- [ ] No hardcoded secrets
- [ ] .gitignore proper
- [ ] No secrets in git history
- [ ] Environment variables used
- [ ] Input validation implemented

#### 6. Submission Package Preparation

**Compile everything:**
```
SUBMISSION/
├── source_code/
│   ├── backend/
│   ├── frontend/
│   ├── .env.example
│   └── README.md
├── documentation/
│   ├── DOCUMENTATION.md
│   ├── ARCHITECTURE.md
│   ├── API_USAGE.md
│   └── COMPONENT_LICENSES.md
├── security/
│   ├── npm_audit.txt
│   └── dependency_check.html
├── demo_video.mp4
└── SUBMISSION_INFO.txt
```

#### 7. Presentation Preparation

**A. Slide Deck**
Structure (10-15 slides):
1. Opening (team intro)
2. Problem statement (with data!)
3. Solution overview
4. Demo (live or video)
5. Technical highlights
6. Impact & sustainability
7. Closing

**B. Demo Video (3-5 menit)**
Script:
- Opening: Nama tim, aplikasi, tagline
- Problem (30 sec)
- Demo fitur utama (2-3 min)
- API integration highlight
- Closing: Impact statement

Record & edit:
- Use OBS / Loom
- 720p minimum
- Clear narration
- Background music (optional)

**C. Rehearsal**
- Practice 5x minimum
- Time it (max 15 menit)
- Prepare for Q&A
- All members harus bisa jawab technical questions

### B. TIMELINE DATA & QA

**Day 0 (8-9 Des):**
- [ ] Setup testing environment
- [ ] Install testing tools
- [ ] Buat testing checklist template

**Day 1 (10 Des):**
- [ ] Understand API data structure
- [ ] Plan data processing needs
- [ ] Create documentation template

**Day 2 (11 Des - During Development):**
- [ ] Help with data processing logic
- [ ] Start testing features yang sudah ready
- [ ] Log bugs di project board
- [ ] Start documentation draft

**Day 3 (12 Des - Testing & Documentation):**
- [ ] Comprehensive testing (all features, all scenarios)
- [ ] Security audit (run scans)
- [ ] Complete documentation
- [ ] Compile component license list
- [ ] Prepare submission package

**Day 3 (13 Des - Demo & Submission):**
- [ ] Record demo video
- [ ] Edit & finalize video
- [ ] Create presentation slides
- [ ] Final check submission package
- [ ] Upload & submit!

### C. SKILLS REQUIRED

**Must have:**
- Attention to detail (testing!)
- Technical writing
- Data analysis basics
- Organized & systematic

**Nice to have:**
- Testing frameworks (Jest, Pytest)
- Video editing
- Presentation skills
- Statistical analysis

### D. TOOLS & SOFTWARE

**Testing:**
- [ ] Browser DevTools
- [ ] Postman (API testing)
- [ ] Testing framework (Jest/Pytest - optional)

**Documentation:**
- [ ] Markdown editor
- [ ] Screenshot tool
- [ ] Diagram tool (draw.io)

**Video & Presentation:**
- [ ] Screen recorder (OBS / Loom)
- [ ] Video editor (DaVinci Resolve / Filmora)
- [ ] Google Slides / PowerPoint

**Security:**
- [ ] npm audit / pip-audit
- [ ] OWASP Dependency-Check (optional)
- [ ] License checker tools

---

## COLLABORATIVE RESPONSIBILITIES (SEMUA ANGGOTA)

### 1. Daily Communication
- Daily standup: 09:00 & 21:00
- Format: What done | What doing | Blockers
- 15 menit max

### 2. Code Review
- Review pull requests dari anggota lain
- Provide constructive feedback
- Approve merge jika OK

### 3. Git Best Practices
- Clear commit messages
- Frequent commits
- Pull before push
- No force push to main

### 4. Problem Solving
- Help each other when blocked
- Share knowledge & resources
- Pair programming jika stuck

### 5. Final Push
Semua bantu di hari terakhir:
- Testing
- Bug fixing
- Documentation review
- Submission preparation

---

## DECISION MATRIX

Siapa yang decide apa:

| Decision Type | Decision Maker |
|---------------|----------------|
| Technical stack | Ketua Tim (after team discussion) |
| Feature priority | Ketua Tim |
| Design choices | Anggota 2 (Frontend Lead) |
| Data structure | Anggota 1 (Backend Lead) |
| Bug severity | Anggota 3 (QA Lead) |
| Submission timing | Ketua Tim |
| Presentation flow | All (collaborative) |

---

## ESCALATION PATH

Jika ada blocker:

1. Try solve sendiri (max 2 jam)
2. Ask team member untuk help
3. Search online / documentation
4. Ask panitia via official channel (jika tentang API/rules)
5. Ketua tim decide: pivot atau continue

---

## SUCCESS METRICS PER ROLE

**Ketua Tim (Backend):**
- API integration works flawlessly
- No security vulnerabilities
- Backend deployed & stable
- Team coordination smooth

**Frontend Lead:**
- UI menarik & responsive
- Map berfungsi dengan baik
- User experience intuitive
- Deployed & accessible

**Data & QA Lead:**
- Zero critical bugs at submission
- Documentation lengkap & jelas
- Demo video impressive
- Submission package complete

---

## TOOLS SHARED BY ALL

**Communication:**
- WhatsApp/Telegram group
- Google Meet (video calls)

**Project Management:**
- Trello / Notion / GitHub Projects
- Shared calendar

**Code:**
- GitHub repository
- VS Code (recommended)

**Documentation:**
- Google Docs (collaborative writing)
- Google Drive (file sharing)

---

## FINAL CHECKLIST (VERIFY BEFORE SUBMISSION)

**Ketua Tim verify:**
- [ ] All code pushed to GitHub
- [ ] No secrets in repository
- [ ] Backend deployed & accessible
- [ ] API integration documented

**Frontend Lead verify:**
- [ ] All features working
- [ ] Responsive on mobile & desktop
- [ ] Deployed & accessible
- [ ] Screenshots taken

**Data & QA Lead verify:**
- [ ] All testing done
- [ ] Documentation complete
- [ ] Security scans attached
- [ ] Demo video ready
- [ ] Submission package compiled

---

Setiap anggota save file ini dan refer regularly untuk memastikan semua tanggung jawab terpenuhi!

Good luck team! 🚀

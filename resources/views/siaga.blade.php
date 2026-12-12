<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Siaga Magma</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Barlow+Condensed:wght@600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>
    <main class="stage" id="appStage" data-level="3">
        <!-- Latar Belakang Gunung Api Realistis + Efek Dinamis -->
        <div class="backdrop-wrap" aria-hidden="true">
            <img id="volcanoBackdropCalm" class="backdrop-img is-visible" src="assets/volcano-calm.jpg" alt="">
            <img id="volcanoBackdropActive" class="backdrop-img" src="assets/volcano-calm.jpg" alt="">
            <div class="backdrop-tint"></div>
            <canvas id="volcanoFxCanvas" class="fx-canvas"></canvas>
            <div class="backdrop-scrim"></div>
        </div>

        <!-- Banner Cadangan Darurat (Hanya muncul saat sumber bermasalah) -->
        <div id="staleDataBanner" class="stale-strip hidden" role="alert">
            <span>
                <strong>Sumber data bermasalah</strong> — Menampilkan data terakhir tersimpan (<strong id="staleCachedTimestamp">-</strong>).
            </span>
            <button type="button" id="retryFetchBtn" class="stale-strip__btn">Muat Ulang</button>
        </div>

        <div class="hero-screen">
        <!-- Navigasi Atas Minimalis (Sesuai Referensi) -->
        <header class="minimal-nav">
            <div class="nav-left">
                <a href="#" class="logo-outline">SIAGA MAGMA</a>
                <button type="button" id="toggleOutageBtn" class="live-chip" title="Klik untuk simulasi gangguan sumber data">
                    <span class="live-dot" aria-hidden="true"></span>
                    <span id="sourcePillLabel">Live</span>
                </button>
            </div>

            <nav class="nav-links" aria-label="Menu utama">
                <button type="button" class="nav-link" data-open-drawer="lokasi">LOKASI</button>
                <button type="button" class="nav-link" data-open-drawer="pga">POS PGA</button>
                <button type="button" class="nav-link" data-open-drawer="tren">TREN STATUS</button>
                <button type="button" class="nav-link" data-open-drawer="panduan">PANDUAN</button>
                <button type="button" id="menuOpenBtn" class="hamburger-btn" aria-label="Buka panel informasi" data-open-drawer="lokasi">
                    <span></span><span></span><span></span>
                </button>
            </nav>
        </header>

        <!-- Konten Utama Kiri Minimalis (1 Layar Penuh) -->
        <section class="hero-overlay" aria-labelledby="volcanoNameHeading">
            <!-- Pemilih Cepat Lokasi / Gunung Api Minimalis -->
            <div class="quick-context">
                <button type="button" id="quickLocationBtn" class="context-pill" data-open-drawer="lokasi" title="Ubah tempat tinggal atau gunung api">
                    <span id="quickLocationText">Pakem, Sleman</span>
                    <span class="caret" aria-hidden="true">▾</span>
                </button>
                <button type="button" id="useGpsBtn" class="gps-pill" title="Gunakan lokasi GPS saat ini">GPS</button>
                <span id="statusLevelBadge" class="level-tag lvl-3">LEVEL III · SIAGA</span>
            </div>

            <h1 id="volcanoNameHeading" class="hero-title">GUNUNG MERAPI</h1>

            <p id="heroLeadText" class="hero-subtitle">
                Jarak ke Pos PGA Kaliurang <strong id="heroPgaDist">-</strong> · Radius bahaya <strong id="heroRadius">-</strong> (<span id="heroSafetyText">di luar zona bahaya</span>).
                <span class="hero-updated">Pembaruan: <strong id="volcanoUpdatedAt">-</strong></span>
            </p>

            <div class="hero-cta-row">
                <button type="button" id="primaryGuideBtn" class="cta-white-pill" data-open-drawer="panduan">
                    PANDUAN TINDAKAN
                </button>
                <button type="button" class="cta-ghost-pill" data-open-drawer="tren">
                    Lihat Tren &amp; Pos PGA
                </button>
            </div>
        </section>

        <!-- Label Status Minimalis di Sudut Kanan Bawah -->
        <div class="corner-status" aria-hidden="true">
            <span id="cornerNearestText">Terdekat: -</span>
        </div>
        </div>

        <!-- Ringkasan status yang dapat dipindai -->
        <section class="status-band" aria-label="Ringkasan status terkini">
            <div class="status-band__intro">
                <span class="section-kicker">Situasi saat ini</span>
                <strong id="bandVolcanoName">Gunung Merapi</strong>
            </div>
            <div class="status-band__metrics">
                <div class="status-metric">
                    <span>Status</span>
                    <strong id="bandStatusLevel">Level III · Siaga</strong>
                </div>
                <div class="status-metric">
                    <span>Radius bahaya</span>
                    <strong id="bandRadius">-</strong>
                </div>
                <div class="status-metric">
                    <span>Arah angin</span>
                    <strong id="bandWind">-</strong>
                </div>
                <div class="status-metric">
                    <span>Pembaruan</span>
                    <strong id="bandUpdated">-</strong>
                </div>
            </div>
        </section>

        <!-- Lokasi, zona, dan rute -->
        <section class="zone-section" id="zonaAnda">
            <header class="section-heading">
                <div>
                    <span class="section-kicker">Posisi Anda</span>
                    <h2>Apakah Anda berada di zona aman?</h2>
                </div>
                <button type="button" class="section-action" data-open-drawer="lokasi">Ubah lokasi</button>
            </header>

            <div class="zone-layout">
                <div class="zone-map" aria-label="Peta lokasi gunung, Pos PGA, dan lokasi pengguna">
                    <div id="zoneLeafletMap"></div>
                    <div class="map-legend">
                        <span><i class="map-legend__dot map-legend__dot--volcano"></i>Puncak</span>
                        <span><i class="map-legend__dot map-legend__dot--pga"></i>Pos PGA</span>
                        <span><i class="map-legend__dot map-legend__dot--user"></i>Lokasi Anda</span>
                    </div>
                </div>

                <aside class="zone-summary">
                    <span id="zoneStatusPill" class="zone-status">Memeriksa zona</span>
                    <p id="zoneSummaryText">-</p>
                    <dl class="zone-facts">
                        <div>
                            <dt>Ke puncak</dt>
                            <dd id="zoneSummitDistance">-</dd>
                        </div>
                        <div>
                            <dt>Ke Pos PGA</dt>
                            <dd id="zonePgaDistance">-</dd>
                        </div>
                        <div>
                            <dt>Radius bahaya</dt>
                            <dd id="zoneRadius">-</dd>
                        </div>
                    </dl>
                    <a id="sectionMapsLink" href="#" target="_blank" rel="noopener noreferrer" class="route-link">Lihat arah ke Pos PGA <span aria-hidden="true">↗</span></a>
                </aside>
            </div>
        </section>

        <!-- Tindakan level aktif -->
        <section class="actions-section">
            <header class="section-heading section-heading--compact">
                <div>
                    <span class="section-kicker">Tindakan sekarang</span>
                    <h2 id="actionsHeading">Hal yang perlu dilakukan</h2>
                </div>
                <button type="button" class="section-action section-action--dark" data-open-drawer="panduan">Buka panduan lengkap</button>
            </header>
            <div class="action-list" id="activeActionList"></div>
        </section>

        <!-- Tren dan persiapan -->
        <section class="history-kit-section">
            <article class="history-panel">
                <header class="section-heading section-heading--compact">
                    <div>
                        <span class="section-kicker">Perjalanan status</span>
                        <h2>Perubahan terakhir</h2>
                    </div>
                    <button type="button" class="text-action" data-open-drawer="tren">Lihat tren</button>
                </header>
                <div id="sectionHistoryList" class="history-list"></div>
            </article>

            <article class="kit-panel">
                <header class="section-heading section-heading--compact">
                    <div>
                        <span class="section-kicker">Tas siaga</span>
                        <h2>Siapkan sebelum berangkat</h2>
                    </div>
                    <strong id="sectionChecklistScore">0/6</strong>
                </header>
                <ul id="sectionEmergencyChecklist" class="section-kit-list"></ul>
            </article>
        </section>

        <!-- Kontak darurat -->
        <footer class="contact-band">
            <div>
                <span class="section-kicker section-kicker--light">Saluran resmi</span>
                <h2 id="contactPgaName">Pos Pengamatan Gunung Api</h2>
            </div>
            <div class="contact-copy">
                <span>Kontak / radio</span>
                <strong id="contactPgaPhone">-</strong>
            </div>
            <a id="contactMapsLink" href="#" target="_blank" rel="noopener noreferrer" class="contact-route">Buka rute</a>
        </footer>

        <!-- Drawer / Panel Informasi Minimalis (Muncul hanya saat diklik) -->
        <div id="drawerBackdrop" class="drawer-backdrop hidden"></div>
        <aside id="infoDrawer" class="info-drawer hidden" role="dialog" aria-modal="true" aria-labelledby="drawerTitle">
            <div class="drawer-head">
                <div>
                    <span class="drawer-kicker" id="drawerKicker">SIAGA MAGMA</span>
                    <h2 id="drawerTitle">Informasi Gunung Api</h2>
                </div>
                <button type="button" id="closeDrawerBtn" class="close-btn" aria-label="Tutup panel">&times;</button>
            </div>

            <!-- Tab Panel Minimalis -->
            <div class="drawer-tabs" role="tablist">
                <button type="button" class="drawer-tab active" data-tab="lokasi">Lokasi &amp; Gunung</button>
                <button type="button" class="drawer-tab" data-tab="pga">Pos Pengamatan</button>
                <button type="button" class="drawer-tab" data-tab="tren">Tren Status</button>
                <button type="button" class="drawer-tab" data-tab="panduan">Panduan</button>
            </div>

            <div class="drawer-body">
                <!-- TAB 1: Lokasi & Gunung Api -->
                <div id="tabPanel-lokasi" class="tab-panel">
                    <div class="field-group">
                        <label for="residenceSelect">Tempat Tinggal Anda</label>
                        <div class="inline-row">
                            <select id="residenceSelect" class="minimal-select"></select>
                            <button type="button" id="drawerGpsBtn" class="btn-brown-sm">Gunakan GPS</button>
                        </div>
                        <small id="locationFeedback" class="field-hint">Otomatis memilih gunung api terdekat.</small>
                    </div>

                    <div class="field-group">
                        <label for="volcanoSelect">Atau Pilih Gunung Api Langsung</label>
                        <select id="volcanoSelect" class="minimal-select"></select>
                    </div>

                    <div class="summary-strip">
                        <div>
                            <small>Gunung Terdekat</small>
                            <strong id="nearestVolcanoName">-</strong>
                        </div>
                        <span id="nearestDistanceBadge" class="mono-pill">- km</span>
                    </div>
                </div>

                <!-- TAB 2: Pos Pengamatan (PGA) -->
                <div id="tabPanel-pga" class="tab-panel hidden">
                    <div class="pga-metrics">
                        <div class="metric-card">
                            <small>Jarak ke Pos Pengamatan</small>
                            <strong id="distanceToPga">- km</strong>
                        </div>
                        <div class="metric-card">
                            <small>Jarak ke Puncak Kawah</small>
                            <strong id="distanceToSummit">- km</strong>
                        </div>
                    </div>

                    <div class="detail-list">
                        <div class="detail-row">
                            <span>Pos Pengamatan</span>
                            <strong id="pgaHeading">-</strong>
                        </div>
                        <div class="detail-row">
                            <span>Alamat Pos</span>
                            <strong id="pgaAddress">-</strong>
                        </div>
                        <div class="detail-row">
                            <span>Kontak / Radio</span>
                            <strong id="pgaPhone">-</strong>
                        </div>
                        <div class="detail-row">
                            <span>Status Zona Anda</span>
                            <strong id="zoneSafetyBadge">-</strong>
                        </div>
                        <div class="detail-row">
                            <span>Arah Angin &amp; Radius</span>
                            <strong id="pgaWindRadius">-</strong>
                        </div>
                    </div>

                    <p id="hazardNoteText" class="note-box">-</p>

                    <a id="mapsDirectionsLink" href="#" target="_blank" rel="noopener noreferrer" class="btn-red-full">
                        Buka Rute ke Pos Pengamatan
                    </a>
                </div>

                <!-- TAB 3: Tren Riwayat Status -->
                <div id="tabPanel-tren" class="tab-panel hidden">
                    <div class="trend-head-row">
                        <strong id="trendTitle">Riwayat Level Status</strong>
                        <span id="inspectorDate" class="mono-muted">-</span>
                    </div>
                    <div id="trendChartContainer" class="trend-chart-box"></div>
                    <div class="inspector-box">
                        <span id="inspectorBadge" class="tiny-lvl lvl-3">-</span>
                        <p id="inspectorNote">-</p>
                    </div>
                </div>

                <!-- TAB 4: Buku Panduan Visual & Tas Siaga -->
                <div id="tabPanel-panduan" class="tab-panel hidden">
                    <div class="guide-book-header">
                        <div class="guide-level-row">
                            <div>
                                <span class="guide-book-kicker">BUKU PANDUAN VISUAL</span>
                                <span id="guidanceSubtitle" class="guide-sub">-</span>
                            </div>
                            <div class="lvl-pills">
                                <button type="button" class="lvl-pill" data-level="1">I</button>
                                <button type="button" class="lvl-pill" data-level="2">II</button>
                                <button type="button" class="lvl-pill" data-level="3">III</button>
                                <button type="button" class="lvl-pill" data-level="4">IV</button>
                            </div>
                        </div>
                        <p id="guidanceBookSummary" class="guide-book-summary">-</p>
                    </div>

                    <div id="guidanceList" class="guide-book-pages"></div>

                    <details class="kit-drawer">
                        <summary>
                            <span>Checklist Tas Siaga Darurat</span>
                            <strong id="checklistScore">0/6</strong>
                        </summary>
                        <ul id="emergencyChecklist" class="kit-list"></ul>
                    </details>
                </div>
            </div>

            <div class="drawer-foot">
                <span>Tersimpan lokal: <strong id="footerLastSync">-</strong></span>
                <span>Cadangan darurat aktif otomatis</span>
            </div>
        </aside>

        <!-- Modal Poster Infografis Panduan Visual per Level -->
        <div id="posterBackdrop" class="poster-backdrop hidden"></div>
        <section id="guidePosterModal" class="poster-modal hidden" role="dialog" aria-modal="true" aria-labelledby="posterHeadline">
            <!-- Bar Kontrol Level di Atas Poster -->
            <div class="poster-toolbar">
                <div class="poster-lvl-tabs" role="tablist" aria-label="Pilih level poster panduan">
                    <button type="button" class="poster-lvl-btn" data-level="1">Level I · Normal</button>
                    <button type="button" class="poster-lvl-btn" data-level="2">Level II · Waspada</button>
                    <button type="button" class="poster-lvl-btn" data-level="3">Level III · Siaga</button>
                    <button type="button" class="poster-lvl-btn" data-level="4">Level IV · Awas</button>
                </div>
                <button type="button" id="closePosterBtn" class="close-btn" aria-label="Tutup poster panduan">&times;</button>
            </div>

            <!-- Kanvas Poster Bergaya Infografis -->
            <div class="poster-canvas" id="posterCanvas" data-poster-level="3">
                <div class="poster-head">
                    <div class="poster-crest" aria-hidden="true">
                        <svg viewBox="0 0 36 36" width="34" height="34" fill="none">
                            <circle cx="18" cy="18" r="17" fill="#FFFFFF" stroke="#3B2314" stroke-width="2"/>
                            <path d="M8 26L15 11L18 15L21 11L28 26H8Z" fill="#B91C1C"/>
                            <path d="M12 21L18 23.5L24 21L28 26H8L12 21Z" fill="#4A2C1D"/>
                        </svg>
                        <span>SIAGA<br>MAGMA</span>
                    </div>

                    <div class="poster-title-block">
                        <span id="posterBadge" class="poster-red-pill">BERSIAP EVAKUASI!</span>
                        <h2 id="posterHeadline" class="poster-headline">KENALI LANGKAH KESELAMATAN SAAT LEVEL III (SIAGA)</h2>
                        <div id="posterMotto" class="poster-motto-bar">Lindungi Rumah, Amankan Keluarga, Siap Mengungsi Kapan Saja</div>
                    </div>
                </div>

                <!-- Grid Utama: 6 Kartu Langkah Bernomor (Kiri) + Ilustrasi Adegan Besar (Kanan) -->
                <div class="poster-main-grid">
                    <div id="posterStepsGrid" class="poster-steps-grid">
                        <!-- 6 Kartu langkah bernomor 1-6 dirender oleh app.js -->
                    </div>

                    <div id="posterHeroScene" class="poster-hero-scene" aria-hidden="true">
                        <!-- Ilustrasi adegan besar per level dirender oleh app.js -->
                    </div>
                </div>

                <!-- Strip Bawah: Persiapkan Keluarga + Prioritas Keselamatan -->
                <div class="poster-bottom-grid">
                    <div class="poster-prep-box">
                        <div class="poster-prep-bar">PERSIAPKAN KELUARGA &amp; TAS SIAGA SEBELUM DARURAT</div>
                        <div id="posterKitStrip" class="poster-kit-strip">
                            <!-- 5 kartu persiapan interaktif dirender oleh app.js -->
                        </div>
                    </div>

                    <div class="poster-shield-box">
                        <div class="poster-shield-icon" aria-hidden="true">
                            <svg viewBox="0 0 44 48" width="40" height="44" fill="none">
                                <path d="M22 3L40 10V23C40 34 31 41.5 22 45C13 41.5 4 34 4 23V10L22 3Z" fill="#5C3A21" stroke="#3B2314" stroke-width="2"/>
                                <path d="M15 24L20 29L30 18" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                                <circle cx="34" cy="36" r="7" fill="#B91C1C"/>
                                <path d="M34 32C35.8 34.5 36.6 36 36.6 37.3C36.6 38.8 35.4 40 34 40C32.6 40 31.4 38.8 31.4 37.3C31.4 36 32.2 34.5 34 32Z" fill="#FFFFFF"/>
                            </svg>
                        </div>
                        <div class="poster-shield-copy">
                            <p id="posterShieldSummary">Aktivitas gunung api dapat berubah sewaktu-waktu. Ikuti arahan Pos Pengamatan.</p>
                            <strong>KESELAMATAN JIWA ADALAH PRIORITAS UTAMA.</strong>
                            <span id="posterActiveTag" class="poster-active-tag">Status Gunung Aktif: Level III</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- ========================================
         PVMBG ATTRIBUTION FOOTER
         REQUIRED BY MAGMA API HACKATHON 2026 RULES
         ======================================== -->
    <footer class="pvmbg-attribution-footer" role="contentinfo" style="background:linear-gradient(135deg,#2D1810 0%,#1a0f0a 100%);color:#f5f5f4;padding:2rem 1.5rem;margin-top:3rem;border-top:3px solid #B91C1C;">
        <div style="max-width:1200px;margin:0 auto;">
            <div style="display:flex;flex-wrap:wrap;gap:2rem;justify-content:space-between;align-items:center;margin-bottom:1.5rem;">
                <div style="flex:1;min-width:300px;">
                    <div style="margin-bottom:0.75rem;">
                        <strong style="color:#fbbf24;font-size:0.875rem;letter-spacing:0.05em;">SUMBER DATA</strong>
                    </div>
                    <div style="font-size:1.125rem;font-weight:600;margin-bottom:0.5rem;">
                        MAGMA Indonesia, PVMBG
                    </div>
                    <div style="font-size:0.875rem;color:#d1d5db;">
                        Pusat Vulkanologi dan Mitigasi Bencana Geologi
                    </div>
                </div>
                <div style="flex:1;min-width:250px;">
                    <div style="margin-bottom:0.75rem;">
                        <strong style="color:#fbbf24;font-size:0.875rem;letter-spacing:0.05em;">TERAKHIR DIPERBARUI</strong>
                    </div>
                    <div style="font-size:1rem;font-weight:500;" id="lastUpdateTimestamp">
                        <span style="font-family:'Courier New',monospace;">-</span>
                    </div>
                </div>
            </div>
            <div style="background:rgba(185,28,28,0.15);border:2px solid #B91C1C;border-radius:8px;padding:1.25rem;margin-bottom:1.5rem;">
                <div style="display:flex;gap:0.75rem;align-items:flex-start;">
                    <span style="font-size:1.5rem;line-height:1;flex-shrink:0;" aria-hidden="true">??</span>
                    <div style="flex:1;">
                        <strong style="display:block;margin-bottom:0.5rem;font-size:1rem;">DISCLAIMER:</strong>
                        <p style="margin:0;line-height:1.6;font-size:0.9375rem;">
                            Aplikasi ini <strong>BUKAN</strong> merupakan kanal peringatan resmi PVMBG. 
                            Untuk informasi resmi dan terkini, kunjungi 
                            <a href="https://magma.esdm.go.id" target="_blank" rel="noopener noreferrer" style="color:#fbbf24;text-decoration:underline;font-weight:600;">magma.esdm.go.id</a>
                        </p>
                    </div>
                </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;padding-top:1.5rem;border-top:1px solid rgba(245,245,244,0.1);font-size:0.875rem;color:#9ca3af;">
                <div>
                    <strong style="color:#f5f5f4;">SIAGA MAGMA</strong> - Tim HADASAN
                </div>
                <div>
                    MAGMA API Hackathon 2026
                </div>
            </div>
        </div>
    </footer>


    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <script src="js/data.js"></script>
    <script src="js/app.js"></script>
</body>
</html>

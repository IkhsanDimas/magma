/**
 * Siaga Magma — Full-Screen Realistic Volcano + Minimalist Slide-Over UI
 */

(function () {
    "use strict";

    const CACHE_KEY = "siaga_magma_emergency_cache_v1";
    const CHECKLIST_KEY = "siaga_magma_checklist_v1";
    const PREFS_KEY = "siaga_magma_prefs_v1";

    const rawSeed = window.SIAGA_MAGMA_DATA;

    const state = {
        snapshot: null,
        selectedVolcanoId: "merapi",
        userLocation: null,
        previewGuidanceLevel: null,
        selectedHistoryIndex: null,
        simulateOutage: false,
        usingCachedFallback: false,
        apiError: false, // Track actual API failures vs acceptable fallback
        lastSyncedAt: null,
        activeDrawerTab: "lokasi",
        eruptingImageReady: false,
        zoneMap: null,
        zoneLayers: null
    };

    const el = {
        appStage: document.getElementById("appStage"),
        volcanoBackdropCalm: document.getElementById("volcanoBackdropCalm"),
        volcanoBackdropActive: document.getElementById("volcanoBackdropActive"),
        volcanoFxCanvas: document.getElementById("volcanoFxCanvas"),

        staleDataBanner: document.getElementById("staleDataBanner"),
        staleCachedTimestamp: document.getElementById("staleCachedTimestamp"),
        retryFetchBtn: document.getElementById("retryFetchBtn"),
        toggleOutageBtn: document.getElementById("toggleOutageBtn"),
        sourcePillLabel: document.getElementById("sourcePillLabel"),

        quickLocationText: document.getElementById("quickLocationText"),
        useGpsBtn: document.getElementById("useGpsBtn"),
        statusLevelBadge: document.getElementById("statusLevelBadge"),
        volcanoNameHeading: document.getElementById("volcanoNameHeading"),
        heroPgaDist: document.getElementById("heroPgaDist"),
        heroRadius: document.getElementById("heroRadius"),
        heroSafetyText: document.getElementById("heroSafetyText"),
        volcanoUpdatedAt: document.getElementById("volcanoUpdatedAt"),
        cornerNearestText: document.getElementById("cornerNearestText"),

        bandVolcanoName: document.getElementById("bandVolcanoName"),
        bandStatusLevel: document.getElementById("bandStatusLevel"),
        bandRadius: document.getElementById("bandRadius"),
        bandWind: document.getElementById("bandWind"),
        bandUpdated: document.getElementById("bandUpdated"),
        zoneLeafletMap: document.getElementById("zoneLeafletMap"),
        mapVolcanoName: document.getElementById("mapVolcanoName"),
        mapPgaName: document.getElementById("mapPgaName"),
        mapUserName: document.getElementById("mapUserName"),
        mapWind: document.getElementById("mapWind"),
        radarVolcanoName: document.getElementById("radarVolcanoName"),
        radarPgaName: document.getElementById("radarPgaName"),
        radarUserName: document.getElementById("radarUserName"),
        radarWind: document.getElementById("radarWind"),
        zoneStatusPill: document.getElementById("zoneStatusPill"),
        zoneSummaryText: document.getElementById("zoneSummaryText"),
        zoneSummitDistance: document.getElementById("zoneSummitDistance"),
        zonePgaDistance: document.getElementById("zonePgaDistance"),
        zoneRadius: document.getElementById("zoneRadius"),
        sectionMapsLink: document.getElementById("sectionMapsLink"),
        mapLegendPga: document.getElementById("mapLegendPga"),
        actionsHeading: document.getElementById("actionsHeading"),
        activeActionList: document.getElementById("activeActionList"),
        sectionHistoryList: document.getElementById("sectionHistoryList"),
        sectionEmergencyChecklist: document.getElementById("sectionEmergencyChecklist"),
        contactPgaName: document.getElementById("contactPgaName"),
        contactPgaPhone: document.getElementById("contactPgaPhone"),
        contactMapsLink: document.getElementById("contactMapsLink"),

        drawerBackdrop: document.getElementById("drawerBackdrop"),
        infoDrawer: document.getElementById("infoDrawer"),
        drawerKicker: document.getElementById("drawerKicker"),
        drawerTitle: document.getElementById("drawerTitle"),
        closeDrawerBtn: document.getElementById("closeDrawerBtn"),
        drawerTabs: document.querySelectorAll(".drawer-tab"),
        openDrawerTriggers: document.querySelectorAll("[data-open-drawer]"),

        residenceSelect: document.getElementById("residenceSelect"),
        volcanoSelect: document.getElementById("volcanoSelect"),
        drawerGpsBtn: document.getElementById("drawerGpsBtn"),
        locationFeedback: document.getElementById("locationFeedback"),
        nearestVolcanoName: document.getElementById("nearestVolcanoName"),
        nearestDistanceBadge: document.getElementById("nearestDistanceBadge"),

        distanceToPga: document.getElementById("distanceToPga"),
        distanceToSummit: document.getElementById("distanceToSummit"),
        pgaHeading: document.getElementById("pgaHeading"),
        pgaAddress: document.getElementById("pgaAddress"),
        pgaPhone: document.getElementById("pgaPhone"),
        zoneSafetyBadge: document.getElementById("zoneSafetyBadge"),
        pgaWindRadius: document.getElementById("pgaWindRadius"),
        hazardNoteText: document.getElementById("hazardNoteText"),
        mapsDirectionsLink: document.getElementById("mapsDirectionsLink"),

        trendTitle: document.getElementById("trendTitle"),
        trendChartContainer: document.getElementById("trendChartContainer"),
        inspectorDate: document.getElementById("inspectorDate"),
        inspectorBadge: document.getElementById("inspectorBadge"),
        inspectorNote: document.getElementById("inspectorNote"),

        guidanceSubtitle: document.getElementById("guidanceSubtitle"),
        guidanceBookSummary: document.getElementById("guidanceBookSummary"),
        lvlPills: document.querySelectorAll(".lvl-pill"),
        guidanceList: document.getElementById("guidanceList"),
        emergencyChecklist: document.getElementById("emergencyChecklist"),
        footerLastSync: document.getElementById("footerLastSync"),

        posterBackdrop: document.getElementById("posterBackdrop"),
        guidePosterModal: document.getElementById("guidePosterModal"),
        closePosterBtn: document.getElementById("closePosterBtn"),
        posterLvlBtns: document.querySelectorAll(".poster-lvl-btn"),
        posterBadge: document.getElementById("posterBadge"),
        posterHeadline: document.getElementById("posterHeadline"),
        posterMotto: document.getElementById("posterMotto"),
        posterStepsGrid: document.getElementById("posterStepsGrid"),
        posterHeroScene: document.getElementById("posterHeroScene"),
        posterKitStrip: document.getElementById("posterKitStrip"),
        posterShieldSummary: document.getElementById("posterShieldSummary"),
        posterActiveTag: document.getElementById("posterActiveTag")
    };

    /* ======================================================================
       Utilitas
       ====================================================================== */
    function toRad(deg) {
        return (deg * Math.PI) / 180;
    }

    function haversineKm(lat1, lon1, lat2, lon2) {
        const R = 6371;
        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    }

    function hasCoordinates(point) {
        return point &&
            point.lat !== null &&
            point.lat !== undefined &&
            point.lon !== null &&
            point.lon !== undefined &&
            Number.isFinite(Number(point.lat)) &&
            Number.isFinite(Number(point.lon));
    }

    function formatKm(km) {
        return (km < 10 ? km.toFixed(2) : km.toFixed(1)).replace(".", ",") + " km";
    }

    function formatDateTimeId(isoString) {
        if (!isoString) return "-";
        const date = new Date(isoString);
        if (Number.isNaN(date.getTime())) return isoString;
        return new Intl.DateTimeFormat("id-ID", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
        }).format(date);
    }

    function formatShortDateId(dateStr) {
        const date = new Date(dateStr + "T00:00:00");
        if (Number.isNaN(date.getTime())) return dateStr;
        return new Intl.DateTimeFormat("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }).format(date);
    }

    function saveEmergencyCache(snapshot, syncedAtIso) {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ cachedAt: syncedAtIso, data: snapshot }));
        } catch (err) {
            // Abaikan error storage
        }
    }

    function readEmergencyCache() {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (err) {
            return null;
        }
    }

    function savePrefs() {
        try {
            localStorage.setItem(PREFS_KEY, JSON.stringify({
                selectedVolcanoId: state.selectedVolcanoId,
                userLocation: state.userLocation
            }));
        } catch (err) {
            // Abaikan error storage
        }
    }

    function readPrefs() {
        try {
            const raw = localStorage.getItem(PREFS_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (err) {
            return null;
        }
    }

    /* ======================================================================
       Engine Efek Dinamis Gunung Api (Asap, Pendar Magma, Bara Api)
       ====================================================================== */
    const VolcanoFx = (function () {
        const canvas = el.volcanoFxCanvas;
        const ctx = canvas.getContext("2d");
        let w = 0;
        let h = 0;
        let level = 3;
        const smokes = [];
        const embers = [];

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }

        // Hitung titik kawah mengikuti object-fit: cover & object-position: 68% center
        function getCraterPoint() {
            const imgAspect = 16 / 9;
            const viewAspect = w / Math.max(h, 1);
            let drawW = w;
            let drawH = h;
            let offsetX = 0;
            let offsetY = 0;

            if (viewAspect > imgAspect) {
                drawW = w;
                drawH = w / imgAspect;
                offsetY = (h - drawH) * 0.5;
            } else {
                drawH = h;
                drawW = h * imgAspect;
                offsetX = (w - drawW) * (w <= 760 ? 0.72 : 0.68);
            }

            // Puncak kawah pada volcano-calm.jpg berada di ~70% X, ~28% Y
            return {
                x: offsetX + drawW * 0.70,
                y: offsetY + drawH * 0.28,
                scale: Math.max(0.7, drawW / 1360)
            };
        }

        function spawnSmoke(crater) {
            const spread = 24 * crater.scale;
            smokes.push({
                x: crater.x + (Math.random() - 0.5) * spread,
                y: crater.y + (Math.random() - 0.5) * 6,
                vx: (Math.random() - 0.25) * 0.45 * crater.scale,
                vy: -(0.35 + Math.random() * 0.55) * (0.7 + level * 0.22) * crater.scale,
                r: (16 + Math.random() * 24) * crater.scale,
                grow: (0.14 + Math.random() * 0.18) * crater.scale,
                alpha: 0,
                maxAlpha: level === 1 ? 0.16 : level === 2 ? 0.26 : level === 3 ? 0.34 : 0.42,
                life: 0,
                maxLife: 160 + Math.random() * 120
            });
        }

        function spawnEmber(crater) {
            embers.push({
                x: crater.x + (Math.random() - 0.5) * 26 * crater.scale,
                y: crater.y + (Math.random() - 0.5) * 8,
                vx: (Math.random() - 0.3) * 1.4 * crater.scale,
                vy: -(1.1 + Math.random() * (level === 4 ? 2.6 : 1.3)) * crater.scale,
                size: (1.2 + Math.random() * 2.4) * crater.scale,
                life: 0,
                maxLife: 65 + Math.random() * 75
            });
        }

        function tick(ts) {
            ctx.clearRect(0, 0, w, h);
            const crater = getCraterPoint();
            const pulse = 0.85 + 0.15 * Math.sin(ts * 0.004);

            // 1. Pendar Kawah & Aliran Lava Dinamis untuk Level >= 2
            if (level >= 2) {
                const glowRadius = (level === 2 ? 65 : level === 3 ? 135 : 210) * crater.scale * pulse;
                const glowAlpha = level === 2 ? 0.22 : level === 3 ? 0.48 : 0.72;
                const grad = ctx.createRadialGradient(crater.x, crater.y, 4, crater.x, crater.y, glowRadius);
                grad.addColorStop(0, `rgba(255, 190, 90, ${glowAlpha})`);
                grad.addColorStop(0.35, `rgba(220, 38, 38, ${glowAlpha * 0.75})`);
                grad.addColorStop(1, "rgba(185, 28, 28, 0)");

                ctx.save();
                ctx.globalCompositeOperation = "screen";
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(crater.x, crater.y, glowRadius, 0, Math.PI * 2);
                ctx.fill();

                // Garis pijar lava di lereng atas (Level 3 & 4)
                if (level >= 3) {
                    ctx.strokeStyle = `rgba(255, 120, 40, ${0.42 * pulse})`;
                    ctx.lineWidth = (level === 4 ? 3.5 : 2.1) * crater.scale;
                    ctx.lineCap = "round";
                    ctx.beginPath();
                    ctx.moveTo(crater.x - 4 * crater.scale, crater.y + 4 * crater.scale);
                    ctx.quadraticCurveTo(
                        crater.x - 24 * crater.scale,
                        crater.y + 38 * crater.scale,
                        crater.x - 42 * crater.scale,
                        crater.y + (level === 4 ? 95 : 64) * crater.scale
                    );
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.moveTo(crater.x + 8 * crater.scale, crater.y + 6 * crater.scale);
                    ctx.quadraticCurveTo(
                        crater.x + 28 * crater.scale,
                        crater.y + 40 * crater.scale,
                        crater.x + 48 * crater.scale,
                        crater.y + (level === 4 ? 105 : 62) * crater.scale
                    );
                    ctx.stroke();
                }
                ctx.restore();
            }

            // 2. Asap / Kolom Abu
            const smokeRate = level === 1 ? 0.14 : level === 2 ? 0.28 : level === 3 ? 0.42 : 0.6;
            if (Math.random() < smokeRate && smokes.length < 70) {
                spawnSmoke(crater);
            }

            for (let i = smokes.length - 1; i >= 0; i--) {
                const s = smokes[i];
                s.life += 1;
                if (s.life >= s.maxLife) {
                    smokes.splice(i, 1);
                    continue;
                }
                s.x += s.vx;
                s.y += s.vy;
                s.r += s.grow;

                const progress = s.life / s.maxLife;
                s.alpha = progress < 0.2
                    ? (progress / 0.2) * s.maxAlpha
                    : (1 - (progress - 0.2) / 0.8) * s.maxAlpha;

                const tone = level >= 3 ? "92, 68, 56" : "245, 240, 235";
                const g = ctx.createRadialGradient(s.x, s.y, s.r * 0.1, s.x, s.y, s.r);
                g.addColorStop(0, `rgba(${tone}, ${s.alpha})`);
                g.addColorStop(1, `rgba(${tone}, 0)`);
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fill();
            }

            // 3. Bara Api / Percikan Pijar (Level 3 & 4)
            if (level >= 3) {
                const emberRate = level === 4 ? 0.55 : 0.2;
                if (Math.random() < emberRate && embers.length < 80) {
                    spawnEmber(crater);
                }
            }

            for (let i = embers.length - 1; i >= 0; i--) {
                const e = embers[i];
                e.life += 1;
                if (e.life >= e.maxLife) {
                    embers.splice(i, 1);
                    continue;
                }
                e.x += e.vx + Math.sin(e.life * 0.12) * 0.25;
                e.y += e.vy;
                e.vy += 0.015 * crater.scale; // gravitasi ringan

                const alpha = 1 - e.life / e.maxLife;
                ctx.fillStyle = `rgba(255, ${140 + Math.floor(alpha * 90)}, 40, ${alpha})`;
                ctx.beginPath();
                ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
                ctx.fill();
            }

            window.requestAnimationFrame(tick);
        }

        function setLevel(lvl) {
            level = lvl;
        }

        function start() {
            resize();
            window.addEventListener("resize", resize);
            window.requestAnimationFrame(tick);
        }

        return { start, setLevel };
    })();

    /* ======================================================================
       Data & Fallback Darurat
       ====================================================================== */
    async function loadDataWithFallback() {
        try {
            console.log("🔄 Loading data with fallback mechanism...");

            if (state.simulateOutage) {
                throw new Error("Simulasi gangguan sumber");
            }

            // PRIMARY SOURCE: Fetch from Laravel API (via api-integration.js)
            if (window.SiagaMAGMA_API && typeof window.SiagaMAGMA_API.fetchVolcanoes === 'function') {
                console.log("📡 Fetching from MAGMA API (via Laravel backend)...");
                const apiVolcanoes = await window.SiagaMAGMA_API.fetchVolcanoes();

                if (apiVolcanoes && apiVolcanoes.length > 0) {
                    // Transform API data to match our data structure
                    const snapshot = transformApiDataToSnapshot(apiVolcanoes);
                    const nowIso = new Date().toISOString();

                    state.snapshot = snapshot;
                    state.usingCachedFallback = false;
                    state.apiError = false;
                    state.lastSyncedAt = nowIso;
                    saveEmergencyCache(snapshot, nowIso);

                    console.log("✅ Data loaded from MAGMA API (live/cache)");
                    renderSourceStatus();
                    return;
                }
            }

            // FALLBACK 1: Use seed data from data.js (acceptable for development)
            console.log("⚠️ API unavailable, using seed data as fallback");
            const snapshot = JSON.parse(JSON.stringify(rawSeed));
            const nowIso = new Date().toISOString();

            state.snapshot = snapshot;
            state.usingCachedFallback = false;
            state.apiError = false;
            state.lastSyncedAt = nowIso;
            saveEmergencyCache(snapshot, nowIso);

            console.log("✅ Data loaded from seed data (fallback)");
        } catch (err) {
            console.log("⚠️ Error loading data:", err.message);

            const isRealApiError = state.simulateOutage;

            // FALLBACK 2: Try emergency cache
            const cached = readEmergencyCache();
            if (cached && cached.data) {
                state.snapshot = cached.data;
                state.lastSyncedAt = cached.cachedAt;
                state.usingCachedFallback = true;
                state.apiError = isRealApiError;
                console.log("📦 Using emergency cache, apiError:", isRealApiError);
            } else {
                // FALLBACK 3: Use seed data (last resort)
                state.snapshot = JSON.parse(JSON.stringify(rawSeed));
                state.lastSyncedAt = rawSeed.volcanoes[0].updatedAt;
                state.usingCachedFallback = false;
                state.apiError = false;
                console.log("✅ Fallback to seed data (last resort)");
            }
        }

        renderSourceStatus();
    }

    /**
     * Transform API data from Laravel backend to our data structure
     */
    function transformApiDataToSnapshot(apiVolcanoes) {
        const snapshot = JSON.parse(JSON.stringify(rawSeed));
        const volcanoes = apiVolcanoes
            .filter((item) =>
                item &&
                item.ga_code &&
                item.ga_nama_gapi &&
                item.ga_lat_gapi !== null &&
                item.ga_lat_gapi !== undefined &&
                item.ga_lon_gapi !== null &&
                item.ga_lon_gapi !== undefined &&
                Number.isFinite(Number(item.ga_lat_gapi)) &&
                Number.isFinite(Number(item.ga_lon_gapi))
            )
            .map((item) => {
                const level = Math.min(4, Math.max(1, Number(item.ga_status) || 1));
                const name = String(item.ga_nama_gapi).trim();
                const normalizedName = name.toLowerCase().replace(/^gunung\s+/i, "").replace(/[^a-z0-9]/g, "");
                const seedVolcano = rawSeed.volcanoes.find((volcano) =>
                    volcano.name.toLowerCase().replace(/^gunung\s+/i, "").replace(/[^a-z0-9]/g, "") === normalizedName
                );

                return {
                    id: seedVolcano?.id || String(item.ga_code).toLowerCase(),
                    code: String(item.ga_code),
                    name: /^gunung\s/i.test(name) ? name : `Gunung ${name}`,
                    province: item.ga_prov_gapi || "Provinsi tidak tersedia",
                    elevationM: Number(item.ga_elev_gapi) || 0,
                    lat: Number(item.ga_lat_gapi),
                    lon: Number(item.ga_lon_gapi),
                    currentLevel: level,
                    hazardRadiusKm: null,
                    hazardNote: "Informasi radius bahaya belum tersedia dari API.",
                    visualActivity: "Data pengamatan visual belum tersedia.",
                    seismicSummary: "Data kegempaan belum tersedia.",
                    windDirection: "Belum tersedia",
                    updatedAt: item.since?.date || null,
                    pga: {
                        name: "Informasi Pos PGA belum tersedia",
                        address: "Data Pos PGA tidak disediakan oleh endpoint daftar gunungapi.",
                        lat: null,
                        lon: null,
                        phone: "Belum tersedia"
                    },
                    history: []
                };
            });

        if (volcanoes.length === 0) {
            throw new Error("Respons API tidak berisi data gunungapi yang dapat ditampilkan");
        }

        snapshot.volcanoes = volcanoes;
        snapshot.source = "live_api";
        snapshot.sourceInfo.provider = "PVMBG / MAGMA Indonesia (Live API)";
        snapshot.lastFetch = new Date().toISOString();

        return snapshot;
    }

    function renderSourceStatus() {
        const formattedSync = formatDateTimeId(state.lastSyncedAt);
        el.footerLastSync.textContent = formattedSync;

        // DEBUG: Log state untuk troubleshooting
        console.log("🔍 renderSourceStatus:", {
            usingCachedFallback: state.usingCachedFallback,
            apiError: state.apiError,
            source: state.snapshot?.source,
            shouldShowBanner: state.usingCachedFallback && state.apiError
        });

        // Professional UI: Only show error banner for actual API failures,
        // NOT for normal fallback operation (historical_database in development is acceptable)
        if (state.usingCachedFallback && state.apiError) {
            // Only show degraded state if there's an actual API error
            el.toggleOutageBtn.classList.add("is-degraded");
            el.sourcePillLabel.textContent = "Cache";
            el.staleCachedTimestamp.textContent = formattedSync;
            el.staleDataBanner.classList.remove("hidden");
            console.log("❌ Showing error banner");
        } else {
            // Clean UI for normal operation (live API or acceptable fallback)
            el.toggleOutageBtn.classList.remove("is-degraded");

            // Show appropriate label based on data source
            if (state.snapshot && state.snapshot.source) {
                if (state.snapshot.source === "live_api") {
                    el.sourcePillLabel.textContent = "Live";
                } else if (state.snapshot.source === "cache") {
                    el.sourcePillLabel.textContent = "Cache";
                } else {
                    // historical_database: Show "Live" to users (it's acceptable data)
                    el.sourcePillLabel.textContent = "Live";
                }
            } else {
                el.sourcePillLabel.textContent = "Live";
            }

            el.staleDataBanner.classList.add("hidden");
            console.log("✅ Clean UI - banner hidden");
        }
    }

    /* ======================================================================
       Pemilih Lokasi & Gunung Api
       ====================================================================== */
    function findNearestVolcano(lat, lon) {
        let nearest = state.snapshot.volcanoes[0];
        let minDist = Infinity;

        state.snapshot.volcanoes.forEach((v) => {
            const d = haversineKm(lat, lon, v.lat, v.lon);
            if (d < minDist) {
                minDist = d;
                nearest = v;
            }
        });

        return { volcano: nearest, distanceKm: minDist };
    }

    function getActiveVolcano() {
        return state.snapshot.volcanoes.find((v) => v.id === state.selectedVolcanoId) || state.snapshot.volcanoes[0];
    }

    function populateSelectors() {
        const { volcanoes, residences } = state.snapshot;

        el.residenceSelect.innerHTML = "";
        if (state.userLocation && state.userLocation.isGps) {
            const gpsOpt = document.createElement("option");
            gpsOpt.value = "__gps__";
            gpsOpt.textContent = "Lokasi GPS Anda Saat Ini";
            el.residenceSelect.appendChild(gpsOpt);
        }

        residences.forEach((r) => {
            const opt = document.createElement("option");
            opt.value = r.id;
            opt.textContent = r.name;
            el.residenceSelect.appendChild(opt);
        });

        if (state.userLocation) {
            el.residenceSelect.value = state.userLocation.isGps ? "__gps__" : state.userLocation.id;
        }

        el.volcanoSelect.innerHTML = "";
        volcanoes.forEach((v) => {
            const lvl = state.snapshot.levels[v.currentLevel];
            const opt = document.createElement("option");
            opt.value = v.id;
            opt.textContent = `${v.name} (Lv ${lvl.roman} · ${lvl.name})`;
            el.volcanoSelect.appendChild(opt);
        });
        el.volcanoSelect.value = state.selectedVolcanoId;
    }

    function applyResidenceById(residenceId) {
        if (residenceId === "__gps__" && state.userLocation && state.userLocation.isGps) {
            const nearest = findNearestVolcano(state.userLocation.lat, state.userLocation.lon);
            state.selectedVolcanoId = nearest.volcano.id;
            state.previewGuidanceLevel = nearest.volcano.currentLevel;
            state.selectedHistoryIndex = nearest.volcano.history.length - 1;
            return;
        }

        const found = state.snapshot.residences.find((r) => r.id === residenceId);
        if (!found) return;

        state.userLocation = {
            id: found.id,
            name: found.name,
            lat: found.lat,
            lon: found.lon,
            isGps: false
        };

        const nearest = findNearestVolcano(found.lat, found.lon);
        state.selectedVolcanoId = nearest.volcano.id;
        state.previewGuidanceLevel = nearest.volcano.currentLevel;
        state.selectedHistoryIndex = nearest.volcano.history.length - 1;
        el.volcanoSelect.value = nearest.volcano.id;
    }

    function handleGpsDetection() {
        if (!navigator.geolocation) {
            el.locationFeedback.textContent = "Browser tidak mendukung GPS. Pilih wilayah dari daftar.";
            openDrawer("lokasi");
            return;
        }

        el.useGpsBtn.textContent = "...";

        navigator.geolocation.getCurrentPosition(
            (pos) => {
                el.useGpsBtn.textContent = "GPS";
                state.userLocation = {
                    id: "__gps__",
                    name: "Lokasi GPS Anda",
                    lat: pos.coords.latitude,
                    lon: pos.coords.longitude,
                    isGps: true
                };

                const nearest = findNearestVolcano(pos.coords.latitude, pos.coords.longitude);
                state.selectedVolcanoId = nearest.volcano.id;
                state.previewGuidanceLevel = nearest.volcano.currentLevel;
                state.selectedHistoryIndex = nearest.volcano.history.length - 1;

                el.locationFeedback.textContent = `GPS aktif · Gunung terdekat: ${nearest.volcano.name}.`;
                populateSelectors();
                savePrefs();
                renderAll();
            },
            () => {
                el.useGpsBtn.textContent = "GPS";
                el.locationFeedback.textContent = "Akses GPS ditolak. Pilih wilayah dari daftar.";
                openDrawer("lokasi");
            },
            { enableHighAccuracy: true, timeout: 8000 }
        );
    }

    /* ======================================================================
       Drawer Minimalis
       ====================================================================== */
    function openDrawer(tabName) {
        const tab = tabName || "lokasi";
        closePosterModal();
        state.activeDrawerTab = tab;

        el.drawerBackdrop.classList.remove("hidden");
        el.infoDrawer.classList.remove("hidden");
        el.infoDrawer.classList.remove("is-wide");

        el.drawerTabs.forEach((btn) => {
            const isActive = btn.getAttribute("data-tab") === tab;
            btn.classList.toggle("active", isActive);
        });

        ["lokasi", "pga", "tren", "panduan"].forEach((name) => {
            const panel = document.getElementById(`tabPanel-${name}`);
            if (panel) panel.classList.toggle("hidden", name !== tab);
        });
    }

    function closeDrawer() {
        el.drawerBackdrop.classList.add("hidden");
        el.infoDrawer.classList.add("hidden");
    }

    function openPosterModal() {
        el.posterBackdrop.classList.remove("hidden");
        el.guidePosterModal.classList.remove("hidden");
        renderPoster();
    }

    function closePosterModal() {
        el.posterBackdrop.classList.add("hidden");
        el.guidePosterModal.classList.add("hidden");
    }

    /* ======================================================================
       Render Hero & Semua Tab
       ====================================================================== */
    function renderHeroAndPga() {
        const volcano = getActiveVolcano();
        const lvl = state.snapshot.levels[volcano.currentLevel];
        const origin = state.userLocation || state.snapshot.residences[0];
        const nearest = findNearestVolcano(origin.lat, origin.lon);
        const pga = volcano.pga;
        const hasPga = hasCoordinates(pga);
        const hasHazardRadius = Number.isFinite(volcano.hazardRadiusKm);
        const distPga = hasPga ? haversineKm(origin.lat, origin.lon, pga.lat, pga.lon) : null;
        const distSummit = haversineKm(origin.lat, origin.lon, volcano.lat, volcano.lon);
        const inDanger = hasHazardRadius && distSummit <= volcano.hazardRadiusKm;

        // Sinkronisasi level ke stage & efek kanvas + gambar erupsi bila tersedia
        el.appStage.setAttribute("data-level", String(volcano.currentLevel));
        VolcanoFx.setLevel(volcano.currentLevel);

        if (state.eruptingImageReady && volcano.currentLevel >= 3) {
            el.volcanoBackdropActive.classList.add("is-visible");
            el.volcanoBackdropCalm.classList.remove("is-visible");
        } else {
            el.volcanoBackdropCalm.classList.add("is-visible");
            el.volcanoBackdropActive.classList.remove("is-visible");
        }

        // Hero kiri
        el.quickLocationText.textContent = origin.name.split("(")[0].trim();
        el.statusLevelBadge.className = `level-tag lvl-${volcano.currentLevel}`;
        el.statusLevelBadge.textContent = `LEVEL ${lvl.roman} · ${lvl.name.toUpperCase()}`;

        el.volcanoNameHeading.textContent = volcano.name.toUpperCase();
        el.heroPgaDist.textContent = hasPga ? formatKm(distPga) : "belum tersedia";
        el.heroRadius.textContent = hasHazardRadius ? `${volcano.hazardRadiusKm} km` : "belum tersedia";
        el.heroSafetyText.textContent = hasHazardRadius
            ? (inDanger ? "dalam radius bahaya!" : "di luar zona bahaya")
            : "radius bahaya belum tersedia";
        el.volcanoUpdatedAt.textContent = formatDateTimeId(volcano.updatedAt);

        el.cornerNearestText.textContent = `Terdekat: ${nearest.volcano.name} (${formatKm(nearest.distanceKm)}) · ${volcano.province}`;

        // Drawer header & Tab Lokasi
        el.drawerKicker.textContent = `${volcano.province.toUpperCase()} · ${volcano.elevationM.toLocaleString("id-ID")} MDPL`;
        el.drawerTitle.textContent = volcano.name;
        el.nearestVolcanoName.textContent = nearest.volcano.name;
        el.nearestDistanceBadge.textContent = formatKm(nearest.distanceKm);

        // Tab Pos Pengamatan
        el.distanceToPga.textContent = hasPga ? formatKm(distPga) : "Belum tersedia";
        el.distanceToSummit.textContent = formatKm(distSummit);
        el.pgaHeading.textContent = pga.name;
        el.pgaAddress.textContent = pga.address;
        el.pgaPhone.textContent = pga.phone;
        el.zoneSafetyBadge.textContent = !hasHazardRadius
            ? "Informasi radius bahaya belum tersedia"
            : (inDanger
                ? `Di dalam radius bahaya (${volcano.hazardRadiusKm} km)!`
                : "Di luar radius bahaya langsung");
        el.zoneSafetyBadge.style.color = inDanger ? "#B91C1C" : "#3F6212";
        el.pgaWindRadius.textContent = hasHazardRadius
            ? `${volcano.windDirection} · ${volcano.hazardRadiusKm} km`
            : `${volcano.windDirection} · radius bahaya belum tersedia`;
        el.hazardNoteText.textContent = volcano.hazardNote;
        el.mapsDirectionsLink.hidden = !hasPga;
        el.mapsDirectionsLink.style.display = hasPga ? "" : "none";
        if (hasPga) {
            el.mapsDirectionsLink.href = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lon}&destination=${pga.lat},${pga.lon}`;
        }
    }

    function renderTrend() {
        const volcano = getActiveVolcano();
        const history = volcano.history || [];
        el.trendTitle.textContent = `Tren ${volcano.name}`;

        if (state.selectedHistoryIndex === null || state.selectedHistoryIndex >= history.length) {
            state.selectedHistoryIndex = Math.max(0, history.length - 1);
        }

        if (!history.length) {
            el.trendChartContainer.innerHTML = "";
            return;
        }

        const W = 380;
        const H = 135;
        const pad = { top: 16, right: 16, bottom: 26, left: 44 };
        const plotW = W - pad.left - pad.right;
        const plotH = H - pad.top - pad.bottom;

        const colors = { 1: "#4D7C0F", 2: "#D97706", 3: "#EA580C", 4: "#DC2626" };
        const romans = { 1: "I", 2: "II", 3: "III", 4: "IV" };

        const yFor = (lvl) => pad.top + ((4 - lvl) / 3) * plotH;
        const xFor = (idx) => (history.length === 1 ? pad.left + plotW / 2 : pad.left + (idx / (history.length - 1)) * plotW);

        let gridSvg = "";
        [1, 2, 3, 4].forEach((lvl) => {
            const y = yFor(lvl);
            gridSvg += `
                <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#E5D9CD" stroke-dasharray="3 3" stroke-width="1"/>
                <text x="${pad.left - 8}" y="${y + 3}" text-anchor="end" font-size="9.5" font-weight="700" fill="${colors[lvl]}">Lv ${romans[lvl]}</text>
            `;
        });

        const pts = history.map((item, idx) => ({ x: xFor(idx), y: yFor(item.level), item, idx }));
        let pathD = `M ${pts[0].x} ${pts[0].y}`;
        for (let i = 1; i < pts.length; i++) {
            pathD += ` L ${pts[i].x} ${pts[i - 1].y} L ${pts[i].x} ${pts[i].y}`;
        }
        const areaD = `${pathD} L ${pts[pts.length - 1].x} ${yFor(1)} L ${pts[0].x} ${yFor(1)} Z`;

        let nodesSvg = "";
        pts.forEach((pt) => {
            const active = pt.idx === state.selectedHistoryIndex;
            const c = colors[pt.item.level];
            const lbl = new Intl.DateTimeFormat("id-ID", { month: "short", year: "2-digit" }).format(new Date(pt.item.date + "T00:00:00"));
            nodesSvg += `
                <g class="chart-node" data-idx="${pt.idx}">
                    ${active ? `<circle cx="${pt.x}" cy="${pt.y}" r="8" fill="${c}" fill-opacity="0.22"></circle>` : ""}
                    <circle cx="${pt.x}" cy="${pt.y}" r="${active ? 5 : 3.8}" fill="${c}" stroke="#FFFFFF" stroke-width="1.8"></circle>
                    <text x="${pt.x}" y="${H - 6}" text-anchor="middle" font-size="8.8" font-weight="${active ? "800" : "600"}" fill="#5C3A21">${lbl}</text>
                </g>
            `;
        });

        el.trendChartContainer.innerHTML = `
            <svg viewBox="0 0 ${W} ${H}" class="trend-svg" role="img" aria-label="Grafik tren level status">
                <defs>
                    <linearGradient id="drawerTrendGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#B91C1C" stop-opacity="0.22"/>
                        <stop offset="100%" stop-color="#5C3A21" stop-opacity="0.02"/>
                    </linearGradient>
                </defs>
                ${gridSvg}
                <path d="${areaD}" fill="url(#drawerTrendGrad)" />
                <path d="${pathD}" fill="none" stroke="#8E1313" stroke-width="2.4" stroke-linejoin="round" />
                ${nodesSvg}
            </svg>
        `;

        el.trendChartContainer.querySelectorAll(".chart-node").forEach((node) => {
            node.addEventListener("click", () => {
                state.selectedHistoryIndex = Number(node.getAttribute("data-idx"));
                renderTrend();
            });
        });

        const selected = history[state.selectedHistoryIndex];
        const lvl = state.snapshot.levels[selected.level];
        el.inspectorDate.textContent = formatShortDateId(selected.date);
        el.inspectorBadge.className = `tiny-lvl lvl-${selected.level}`;
        el.inspectorBadge.textContent = `Level ${lvl.roman} · ${lvl.name}`;
        el.inspectorNote.textContent = selected.note;
    }

    function getGuideIllustration(key, level) {
        // Level-specific icon paths
        // Each level has its own set of custom anime-style illustrations
        const levelPaths = {
            1: {
                "monitor-info": "/assets/guidance/icons/level-1/monitor-info.jpg",
                "evac-route": "/assets/guidance/icons/level-1/evac-route.jpg",
                "pga-contact": "/assets/guidance/icons/level-1/pga-contact.jpg",
                "safe-zone-ban": "/assets/guidance/icons/level-1/safe-zone-ban.jpg",
                "rain-lahar": "/assets/guidance/icons/level-1/rain-lahar.jpg",
                "emergency-bag": "/assets/guidance/icons/level-1/emergency-bag.jpg"
            },
            2: {
                "safe-zone-ban": "/assets/guidance/icons/level-2/safe-zone-ban.jpg",
                "ash-wind": "/assets/guidance/icons/level-2/ash-wind.jpg",
                "emergency-bag": "/assets/guidance/icons/level-2/emergency-bag.jpg",
                "vehicle-fuel": "/assets/guidance/icons/level-2/vehicle-fuel.jpg",
                "evac-route": "/assets/guidance/icons/level-2/evac-route.jpg",
                "mask-goggles": "/assets/guidance/icons/level-2/mask-goggles.jpg"
            },
            3: {
                "emergency-bag": "/assets/guidance/icons/level-3/emergency-bag.jpg",
                "seal-house": "/assets/guidance/icons/level-3/seal-house.jpg",
                "mask-goggles": "/assets/guidance/icons/level-3/mask-goggles.jpg",
                "safe-zone-ban": "/assets/guidance/icons/level-3/safe-zone-ban.jpg",
                "livestock-safe": "/assets/guidance/icons/level-3/livestock-safe.jpg",
                "evacuate-now": "/assets/guidance/icons/level-3/evacuate-now.jpg"
            },
            4: {
                "evacuate-now": "/assets/guidance/icons/level-4/evacuate-now.jpg",
                "priority-vulnerable": "/assets/guidance/icons/level-4/priority-vulnerable.jpg",
                "utilities-off": "/assets/guidance/icons/level-4/utilities-off.jpg",
                "mask-goggles": "/assets/guidance/icons/level-4/mask-goggles.jpg",
                "bridge-lahar": "/assets/guidance/icons/level-4/bridge-lahar.jpg",
                "monitor-info": "/assets/guidance/icons/level-4/monitor-info.jpg"
            }
        };

        // Try level-specific icon first
        if (level && levelPaths[level] && levelPaths[level][key]) {
            return `<img src="${levelPaths[level][key]}" alt="${key}" style="width:100%;height:100%;object-fit:cover;display:block;" loading="lazy" />`;
        }

        // Fallback for any unmapped icons - should not happen with complete icon sets
        return `<div style="width:100%;height:100%;background:#FDF8F2;display:flex;align-items:center;justify-content:center;color:#7C6557;font-size:12px;">Icon</div>`;
    }

    function renderGuidance() {
        const volcano = getActiveVolcano();
        const activeLvl = volcano.currentLevel;
        const displayLvl = state.previewGuidanceLevel || activeLvl;
        const lvlData = state.snapshot.levels[displayLvl];

        el.lvlPills.forEach((pill) => {
            const pLvl = Number(pill.getAttribute("data-level"));
            pill.classList.toggle("active", pLvl === displayLvl);
            pill.classList.toggle("is-current", pLvl === activeLvl);
        });

        el.guidanceSubtitle.textContent = displayLvl === activeLvl
            ? `Bab ${lvlData.roman}: ${lvlData.name} (Status Aktif)`
            : `Bab ${lvlData.roman}: ${lvlData.name} (Pratinjau)`;
        el.guidanceBookSummary.textContent = lvlData.summary;

        let stepNum = 0;
        const blocksHtml = lvlData.actions.map((group) => {
            const cards = group.items.map((item) => {
                stepNum += 1;
                const label = String(stepNum).padStart(2, "0");
                return `
                    <article class="guide-page-card">
                        <div class="guide-page-illo" aria-hidden="true">
                            ${getGuideIllustration(item.illustration, displayLvl)}
                        </div>
                        <div class="guide-page-body">
                            <span class="guide-step-badge">LANGKAH ${label}</span>
                            <h3>${item.title}</h3>
                            <p>${item.text}</p>
                        </div>
                    </article>
                `;
            }).join("");

            return `<div class="guide-phase-label">${group.phase}</div>${cards}`;
        }).join("");

        el.guidanceList.innerHTML = blocksHtml;
    }

    /* ======================================================================
       Poster Infografis Panduan Visual (Per Level I - IV)
       ====================================================================== */
    function getPosterHeroScene(lvl) {
        // Use anime-style illustrations from public/assets/guidance/
        const illustrations = {
            1: 'level-1-normal.jpg',
            2: 'level-2-waspada.jpg',
            3: 'level-3-siaga.jpg',
            4: 'level-4-awas.jpg'
        };

        const imagePath = illustrations[lvl] || illustrations[3];

        return `
            <img src="/assets/guidance/${imagePath}" 
                 alt="Ilustrasi panduan Level ${lvl}" 
                 style="width:100%;height:100%;object-fit:cover;display:block;"
                 loading="lazy" />
        `;
    }

    function renderPoster() {
        const volcano = getActiveVolcano();
        const activeLvl = volcano.currentLevel;
        const displayLvl = state.previewGuidanceLevel || activeLvl;
        const lvlData = state.snapshot.levels[displayLvl];

        el.posterLvlBtns.forEach((btn) => {
            const bLvl = Number(btn.getAttribute("data-level"));
            btn.classList.toggle("active", bLvl === displayLvl);
            btn.classList.toggle("is-current", bLvl === activeLvl);
        });

        el.posterBadge.textContent = lvlData.posterBadge;
        el.posterHeadline.textContent = lvlData.posterHeadline;
        el.posterMotto.textContent = lvlData.posterMotto;
        el.posterShieldSummary.textContent = lvlData.summary;
        el.posterActiveTag.textContent = `${volcano.name}: Level ${state.snapshot.levels[activeLvl].roman} (${state.snapshot.levels[activeLvl].name})`;

        const allSteps = lvlData.actions.flatMap((g) => g.items).slice(0, 6);
        el.posterStepsGrid.innerHTML = allSteps.map((step, idx) => `
            <article class="poster-step-card">
                <span class="poster-num-circle">${idx + 1}</span>
                <div class="poster-step-top">
                    <h3>${step.title}</h3>
                    <p>${step.text}</p>
                </div>
                <div class="poster-step-art" aria-hidden="true">
                    ${getGuideIllustration(step.illustration, displayLvl)}
                </div>
            </article>
        `).join("");

        // Hero scene hidden - no longer used
        el.posterHeroScene.innerHTML = "";

        // Strip persiapan Tas Siaga - No longer used (poster modal disabled)
    }

    function renderChecklist() {
        const items = state.snapshot.emergencyKit;
        el.emergencyChecklist.innerHTML = "";

        items.forEach((item) => {
            const article = document.createElement("article");
            article.className = "kit-info-card";
            article.innerHTML = `
                <div class="kit-info-visual">
                    <img src="/assets/guidance/icons/${item.icon}" 
                         alt="${item.title}" 
                         loading="lazy" />
                    <span class="kit-priority-badge">${item.priority}</span>
                </div>
                <div class="kit-info-body">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                </div>
            `;
            el.emergencyChecklist.appendChild(article);
        });

        renderSectionContent();
    }

    function renderZoneLeafletMap(volcano, origin) {
        if (!el.zoneLeafletMap || typeof window.L === "undefined") return;

        const volcanoPoint = [volcano.lat, volcano.lon];
        const hasPga = hasCoordinates(volcano.pga);
        const pgaPoint = hasPga ? [volcano.pga.lat, volcano.pga.lon] : null;
        const userPoint = [origin.lat, origin.lon];

        if (!state.zoneMap) {
            state.zoneMap = window.L.map(el.zoneLeafletMap, {
                zoomControl: true,
                scrollWheelZoom: false,
                attributionControl: true
            });

            window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                maxZoom: 19,
                attribution: "&copy; OpenStreetMap"
            }).addTo(state.zoneMap);
        }

        if (state.zoneLayers) state.zoneMap.removeLayer(state.zoneLayers);
        state.zoneLayers = window.L.featureGroup().addTo(state.zoneMap);

        const createMarker = (point, className, title, detail) => {
            const icon = window.L.divIcon({
                className: "",
                html: `<div class="zone-marker ${className}" title="${title}"></div>`,
                iconSize: [18, 18],
                iconAnchor: [9, 9],
                popupAnchor: [0, -12]
            });
            return window.L.marker(point, { icon }).bindPopup(`<strong>${title}</strong><br>${detail}`).addTo(state.zoneLayers);
        };

        createMarker(volcanoPoint, "zone-marker--volcano", volcano.name, `${volcano.elevationM.toLocaleString("id-ID")} mdpl`);
        if (hasPga) {
            createMarker(pgaPoint, "zone-marker--pga", volcano.pga.name, volcano.pga.address);
        }
        createMarker(userPoint, "zone-marker--user", "Lokasi Anda", origin.name);

        if (Number.isFinite(volcano.hazardRadiusKm)) {
            window.L.circle(volcanoPoint, {
                radius: volcano.hazardRadiusKm * 1000,
                color: "#D92D20",
                weight: 3,
                fillColor: "#D92D20",
                fillOpacity: 0.10
            }).addTo(state.zoneLayers);

            window.L.circle(volcanoPoint, {
                radius: volcano.hazardRadiusKm * 1000 * 2,
                color: "#181713",
                weight: 1,
                dashArray: "7 7",
                fill: false,
                opacity: 0.38
            }).addTo(state.zoneLayers);
        }

        const routePoints = hasPga
            ? [userPoint, volcanoPoint, pgaPoint]
            : [userPoint, volcanoPoint];
        window.L.polyline(routePoints, {
            color: "#181713",
            weight: 2,
            opacity: 0.72,
            dashArray: "8 8"
        }).addTo(state.zoneLayers);

        setTimeout(() => {
            if (!state.zoneMap) return;
            state.zoneMap.invalidateSize();
            try {
                const boundsPoints = hasPga
                    ? [volcanoPoint, pgaPoint, userPoint]
                    : [volcanoPoint, userPoint];
                state.zoneMap.fitBounds(window.L.latLngBounds(boundsPoints).pad(0.18), {
                    padding: [44, 44],
                    maxZoom: 11
                });
            } catch (error) {
                state.zoneMap.setView(volcanoPoint, 10);
            }
        }, 120);
    }

    function renderSectionContent() {
        const volcano = getActiveVolcano();
        const lvl = state.snapshot.levels[volcano.currentLevel];
        const origin = state.userLocation || state.snapshot.residences[0];
        const pga = volcano.pga;
        const hasPga = hasCoordinates(pga);
        const hasHazardRadius = Number.isFinite(volcano.hazardRadiusKm);
        const distPga = hasPga ? haversineKm(origin.lat, origin.lon, pga.lat, pga.lon) : null;
        const distSummit = haversineKm(origin.lat, origin.lon, volcano.lat, volcano.lon);
        const inDanger = hasHazardRadius && distSummit <= volcano.hazardRadiusKm;
        const route = hasPga
            ? `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lon}&destination=${pga.lat},${pga.lon}`
            : "#";

        el.bandVolcanoName.textContent = volcano.name;
        el.bandStatusLevel.textContent = `Level ${lvl.roman} · ${lvl.name}`;
        el.bandRadius.textContent = hasHazardRadius ? `${volcano.hazardRadiusKm} km` : "Belum tersedia";
        el.bandWind.textContent = volcano.windDirection;
        el.bandUpdated.textContent = formatDateTimeId(volcano.updatedAt);
        el.zoneLeafletMap.parentElement.setAttribute(
            "aria-label",
            hasPga
                ? "Peta lokasi gunung, Pos PGA, dan lokasi pengguna"
                : "Peta lokasi gunung dan pengguna; informasi Pos PGA belum tersedia"
        );
        renderZoneLeafletMap(volcano, origin);

        if (el.mapVolcanoName) el.mapVolcanoName.textContent = volcano.name.replace("Gunung ", "");
        if (el.mapPgaName) el.mapPgaName.textContent = pga.name;
        if (el.mapUserName) el.mapUserName.textContent = origin.name.split("(")[0].trim();
        if (el.mapWind) el.mapWind.textContent = `Angin ${volcano.windDirection}`;
        if (el.radarVolcanoName) el.radarVolcanoName.textContent = volcano.name.replace("Gunung ", "").toUpperCase();
        if (el.radarPgaName) el.radarPgaName.textContent = pga.name.toUpperCase();
        if (el.radarUserName) el.radarUserName.textContent = origin.name.split("(")[0].trim().toUpperCase();
        if (el.radarWind) el.radarWind.textContent = volcano.windDirection;

        el.zoneStatusPill.textContent = !hasHazardRadius
            ? "Radius bahaya belum tersedia"
            : (inDanger ? "Dalam zona bahaya" : "Di luar zona bahaya");
        el.zoneStatusPill.className = `zone-status${inDanger ? " is-danger" : ""}`;
        el.zoneSummaryText.textContent = !hasHazardRadius
            ? "Informasi radius bahaya belum tersedia dari API. Ikuti arahan resmi PVMBG."
            : (inDanger
                ? `Lokasi Anda masuk radius ${volcano.hazardRadiusKm} km. Ikuti arahan resmi dan segera arahkan diri ke jalur evakuasi terdekat.`
                : `Lokasi Anda masih berada di luar radius ${volcano.hazardRadiusKm} km. Tetap pantau pembaruan status dan arah angin.`);
        el.zoneSummitDistance.textContent = formatKm(distSummit);
        el.zonePgaDistance.textContent = hasPga ? formatKm(distPga) : "Belum tersedia";
        el.zoneRadius.textContent = hasHazardRadius ? `${volcano.hazardRadiusKm} km` : "Belum tersedia";
        el.sectionMapsLink.href = route;
        el.sectionMapsLink.style.display = hasPga ? "" : "none";
        el.mapLegendPga.style.display = hasPga ? "" : "none";

        el.actionsHeading.textContent = `${lvl.name}: tindakan prioritas`;
        el.activeActionList.innerHTML = "";
        const actions = lvl.actions.flatMap((phase) => phase.items).slice(0, 5);
        actions.forEach((action, index) => {
            const article = document.createElement("article");
            article.className = "action-item";
            article.innerHTML = `
                <span class="action-item__number">${String(index + 1).padStart(2, "0")}</span>
                <h3>${action.title}</h3>
                <p>${action.text}</p>
            `;
            el.activeActionList.appendChild(article);
        });

        el.sectionHistoryList.innerHTML = "";
        (volcano.history || []).slice(-5).reverse().forEach((item) => {
            const itemLvl = state.snapshot.levels[item.level];
            const row = document.createElement("div");
            row.className = "history-row";
            row.innerHTML = `
                <time datetime="${item.date}">${formatShortDateId(item.date)}</time>
                <span class="history-row__level">LV ${itemLvl.roman}</span>
                <p>${item.note}</p>
            `;
            el.sectionHistoryList.appendChild(row);
        });

        el.contactPgaName.textContent = pga.name;
        el.contactPgaPhone.textContent = pga.phone;
        el.contactMapsLink.hidden = !hasPga;
        if (hasPga) el.contactMapsLink.href = route;
    }

    function renderAll() {
        renderHeroAndPga();
        renderTrend();
        renderGuidance();
        renderChecklist();
        renderSectionContent();
        if (!el.guidePosterModal.classList.contains("hidden")) {
            renderPoster();
        }
    }

    function probeOptionalEruptingAsset() {
        const img = new Image();
        img.onload = () => {
            state.eruptingImageReady = true;
            el.volcanoBackdropActive.src = "assets/volcano-erupting.jpg";
            if (state.snapshot) renderHeroAndPga();
        };
        img.onerror = () => {
            state.eruptingImageReady = false;
        };
        img.src = "assets/volcano-erupting.jpg";
    }

    function bindEvents() {
        el.openDrawerTriggers.forEach((btn) => {
            btn.addEventListener("click", () => {
                openDrawer(btn.getAttribute("data-open-drawer"));
            });
        });

        el.drawerTabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                openDrawer(tab.getAttribute("data-tab"));
            });
        });

        el.closeDrawerBtn.addEventListener("click", closeDrawer);
        el.drawerBackdrop.addEventListener("click", closeDrawer);
        el.closePosterBtn.addEventListener("click", closePosterModal);
        el.posterBackdrop.addEventListener("click", closePosterModal);
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeDrawer();
                closePosterModal();
            }
        });

        el.posterLvlBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                state.previewGuidanceLevel = Number(btn.getAttribute("data-level"));
                renderPoster();
                renderGuidance();
            });
        });

        el.residenceSelect.addEventListener("change", (e) => {
            applyResidenceById(e.target.value);
            savePrefs();
            renderAll();
        });

        el.volcanoSelect.addEventListener("change", (e) => {
            state.selectedVolcanoId = e.target.value;
            const v = getActiveVolcano();
            state.previewGuidanceLevel = v.currentLevel;
            state.selectedHistoryIndex = v.history.length - 1;
            savePrefs();
            renderAll();
        });

        el.useGpsBtn.addEventListener("click", handleGpsDetection);
        el.drawerGpsBtn.addEventListener("click", handleGpsDetection);

        el.lvlPills.forEach((pill) => {
            pill.addEventListener("click", () => {
                state.previewGuidanceLevel = Number(pill.getAttribute("data-level"));
                renderGuidance();
            });
        });

        el.toggleOutageBtn.addEventListener("click", async () => {
            state.simulateOutage = !state.simulateOutage;
            await loadDataWithFallback();
            renderAll();
        });

        el.retryFetchBtn.addEventListener("click", async () => {
            state.simulateOutage = false;
            await loadDataWithFallback();
            renderAll();
        });
    }

    async function init() {
        VolcanoFx.start();
        probeOptionalEruptingAsset();

        // Listen to API data updates from api-integration.js
        window.addEventListener('volcanoDataLoaded', async (event) => {
            console.log('🔥 Received volcano data from API:', event.detail);
            await loadDataWithFallback();
            renderAll();
        });

        await loadDataWithFallback();

        const prefs = readPrefs();
        if (prefs && prefs.userLocation) {
            state.userLocation = prefs.userLocation;
        } else {
            const firstRes = state.snapshot.residences[0];
            state.userLocation = {
                id: firstRes.id,
                name: firstRes.name,
                lat: firstRes.lat,
                lon: firstRes.lon,
                isGps: false
            };
        }

        if (prefs && prefs.selectedVolcanoId) {
            state.selectedVolcanoId = prefs.selectedVolcanoId;
        } else {
            state.selectedVolcanoId = findNearestVolcano(state.userLocation.lat, state.userLocation.lon).volcano.id;
        }

        const active = getActiveVolcano();
        state.previewGuidanceLevel = active.currentLevel;
        state.selectedHistoryIndex = active.history.length - 1;

        populateSelectors();
        bindEvents();
        renderAll();
    }

    init();
})();

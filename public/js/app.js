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
        actionsHeading: document.getElementById("actionsHeading"),
        activeActionList: document.getElementById("activeActionList"),
        sectionHistoryList: document.getElementById("sectionHistoryList"),
        sectionChecklistScore: document.getElementById("sectionChecklistScore"),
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
        checklistScore: document.getElementById("checklistScore"),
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
            if (state.simulateOutage) {
                throw new Error("Simulasi gangguan sumber");
            }
            const snapshot = JSON.parse(JSON.stringify(rawSeed));
            const nowIso = new Date().toISOString();

            state.snapshot = snapshot;
            state.usingCachedFallback = false;
            state.lastSyncedAt = nowIso;
            saveEmergencyCache(snapshot, nowIso);
        } catch (err) {
            const cached = readEmergencyCache();
            if (cached && cached.data) {
                state.snapshot = cached.data;
                state.lastSyncedAt = cached.cachedAt;
            } else {
                state.snapshot = JSON.parse(JSON.stringify(rawSeed));
                state.lastSyncedAt = rawSeed.volcanoes[0].updatedAt;
            }
            state.usingCachedFallback = true;
        }

        renderSourceStatus();
    }

    function renderSourceStatus() {
        const formattedSync = formatDateTimeId(state.lastSyncedAt);
        el.footerLastSync.textContent = formattedSync;

        if (state.usingCachedFallback) {
            el.toggleOutageBtn.classList.add("is-degraded");
            el.sourcePillLabel.textContent = "Cache";
            el.staleCachedTimestamp.textContent = formattedSync;
            el.staleDataBanner.classList.remove("hidden");
        } else {
            el.toggleOutageBtn.classList.remove("is-degraded");
            el.sourcePillLabel.textContent = "Live";
            el.staleDataBanner.classList.add("hidden");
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
        if (tab === "panduan") {
            closeDrawer();
            openPosterModal();
            return;
        }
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

        const distPga = haversineKm(origin.lat, origin.lon, pga.lat, pga.lon);
        const distSummit = haversineKm(origin.lat, origin.lon, volcano.lat, volcano.lon);
        const inDanger = distSummit <= volcano.hazardRadiusKm;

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
        el.heroPgaDist.textContent = formatKm(distPga);
        el.heroRadius.textContent = `${volcano.hazardRadiusKm} km`;
        el.heroSafetyText.textContent = inDanger ? "dalam radius bahaya!" : "di luar zona bahaya";
        el.volcanoUpdatedAt.textContent = formatDateTimeId(volcano.updatedAt);

        el.cornerNearestText.textContent = `Terdekat: ${nearest.volcano.name} (${formatKm(nearest.distanceKm)}) · ${volcano.province}`;

        // Drawer header & Tab Lokasi
        el.drawerKicker.textContent = `${volcano.province.toUpperCase()} · ${volcano.elevationM.toLocaleString("id-ID")} MDPL`;
        el.drawerTitle.textContent = volcano.name;
        el.nearestVolcanoName.textContent = nearest.volcano.name;
        el.nearestDistanceBadge.textContent = formatKm(nearest.distanceKm);

        // Tab Pos Pengamatan
        el.distanceToPga.textContent = formatKm(distPga);
        el.distanceToSummit.textContent = formatKm(distSummit);
        el.pgaHeading.textContent = pga.name;
        el.pgaAddress.textContent = pga.address;
        el.pgaPhone.textContent = pga.phone;
        el.zoneSafetyBadge.textContent = inDanger
            ? `Di dalam radius bahaya (${volcano.hazardRadiusKm} km)!`
            : "Di luar radius bahaya langsung";
        el.zoneSafetyBadge.style.color = inDanger ? "#B91C1C" : "#3F6212";
        el.pgaWindRadius.textContent = `${volcano.windDirection} · ${volcano.hazardRadiusKm} km`;
        el.hazardNoteText.textContent = volcano.hazardNote;
        el.mapsDirectionsLink.href = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lon}&destination=${pga.lat},${pga.lon}`;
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

    function getGuideIllustration(key) {
        const scenes = {
            "monitor-info": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <path d="M0 72 L36 46 L68 72 Z" fill="#C9B29E"/>
                    <path d="M52 72 L86 38 L120 72 Z" fill="#633D26"/>
                    <rect x="0" y="72" width="120" height="18" fill="#E8D8C8"/>
                    <rect x="20" y="20" width="38" height="58" rx="6" fill="#3B2314"/>
                    <rect x="24" y="26" width="30" height="44" rx="3" fill="#FFFFFF"/>
                    <rect x="28" y="31" width="22" height="7" rx="3" fill="#B91C1C"/>
                    <rect x="28" y="42" width="18" height="3" rx="1.5" fill="#7C6557"/>
                    <rect x="28" y="48" width="22" height="3" rx="1.5" fill="#C9B29E"/>
                    <circle cx="86" cy="30" r="10" fill="#B91C1C" fill-opacity="0.18"/>
                    <path d="M81 30 Q86 24 91 30" stroke="#B91C1C" stroke-width="2" stroke-linecap="round"/>
                </svg>`,
            "evac-route": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <path d="M0 68 L28 36 L58 68 Z" fill="#633D26"/>
                    <rect x="0" y="68" width="120" height="22" fill="#E6D5C4"/>
                    <path d="M12 90 L52 68 L74 68 L44 90 Z" fill="#B99C82"/>
                    <rect x="68" y="24" width="38" height="24" rx="4" fill="#B91C1C"/>
                    <rect x="85" y="48" width="4" height="24" fill="#3B2314"/>
                    <path d="M75 36 H96 M91 31 L97 36 L91 41" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="52" cy="54" r="4" fill="#3B2314"/>
                    <path d="M52 58 L52 66 M48 61 L56 61" stroke="#3B2314" stroke-width="2.4" stroke-linecap="round"/>
                </svg>`,
            "pga-contact": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <path d="M58 70 L90 30 L120 70 Z" fill="#8C6447"/>
                    <rect x="0" y="70" width="120" height="20" fill="#E6D5C4"/>
                    <rect x="18" y="38" width="36" height="32" rx="3" fill="#FFFFFF" stroke="#3B2314" stroke-width="2"/>
                    <path d="M14 40 L36 24 L58 40 Z" fill="#B91C1C"/>
                    <rect x="31" y="52" width="10" height="18" fill="#633D26"/>
                    <line x1="36" y1="12" x2="36" y2="24" stroke="#3B2314" stroke-width="2"/>
                    <circle cx="36" cy="11" r="3" fill="#B91C1C"/>
                    <path d="M29 12 Q36 5 43 12" stroke="#B91C1C" stroke-width="1.6" stroke-linecap="round"/>
                </svg>`,
            "safe-zone-ban": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <path d="M22 72 L58 24 L94 72 Z" fill="#5C3A21"/>
                    <path d="M48 37 L58 24 L68 37 L63 40 L58 36 L53 40 Z" fill="#B91C1C"/>
                    <rect x="0" y="72" width="120" height="18" fill="#E6D5C4"/>
                    <circle cx="88" cy="46" r="18" fill="#FFFFFF" stroke="#B91C1C" stroke-width="4"/>
                    <line x1="76" y1="58" x2="100" y2="34" stroke="#B91C1C" stroke-width="4" stroke-linecap="round"/>
                </svg>`,
            "rain-lahar": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <path d="M0 64 L32 32 L68 64 Z" fill="#633D26"/>
                    <ellipse cx="78" cy="22" rx="18" ry="10" fill="#7C6557"/>
                    <ellipse cx="92" cy="24" rx="14" ry="8" fill="#5C3A21"/>
                    <line x1="72" y1="36" x2="68" y2="46" stroke="#633D26" stroke-width="2" stroke-linecap="round"/>
                    <line x1="84" y1="36" x2="80" y2="46" stroke="#633D26" stroke-width="2" stroke-linecap="round"/>
                    <line x1="96" y1="36" x2="92" y2="46" stroke="#633D26" stroke-width="2" stroke-linecap="round"/>
                    <path d="M0 70 Q30 62 60 70 T120 70 L120 90 L0 90 Z" fill="#4A2C1D"/>
                    <path d="M12 78 Q34 73 56 78 T108 78" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>
                    <polygon points="94,50 106,70 82,70" fill="#B91C1C"/>
                    <line x1="94" y1="57" x2="94" y2="63" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="94" cy="66.5" r="1.2" fill="#FFFFFF"/>
                </svg>`,
            "ash-wind": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <path d="M0 72 L24 38 L48 72 Z" fill="#5C3A21"/>
                    <ellipse cx="44" cy="26" rx="16" ry="9" fill="#9A8476"/>
                    <ellipse cx="66" cy="24" rx="22" ry="11" fill="#7C6557"/>
                    <path d="M52 36 H96 M64 43 H104" stroke="#B91C1C" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 4"/>
                    <rect x="68" y="54" width="28" height="18" fill="#FFFFFF" stroke="#3B2314" stroke-width="1.8"/>
                    <path d="M64 55 L82 43 L100 55 Z" fill="#B91C1C"/>
                    <rect x="0" y="72" width="120" height="18" fill="#E6D5C4"/>
                </svg>`,
            "emergency-bag": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <rect x="0" y="74" width="120" height="16" fill="#E6D5C4"/>
                    <path d="M44 26 C44 18 68 18 68 26" stroke="#3B2314" stroke-width="3" fill="none"/>
                    <rect x="34" y="26" width="44" height="48" rx="12" fill="#B91C1C"/>
                    <rect x="40" y="45" width="32" height="22" rx="6" fill="#8E1313"/>
                    <rect x="52" y="31" width="8" height="10" rx="2" fill="#FFFFFF"/>
                    <rect x="54.5" y="33" width="3" height="6" fill="#B91C1C"/>
                    <rect x="53" y="34.5" width="6" height="3" fill="#B91C1C"/>
                    <rect x="84" y="46" width="14" height="28" rx="4" fill="#FFFFFF" stroke="#3B2314" stroke-width="1.8"/>
                    <rect x="87" y="41" width="8" height="5" rx="1" fill="#633D26"/>
                    <rect x="16" y="54" width="14" height="20" rx="2" fill="#FFFFFF" stroke="#633D26" stroke-width="1.6"/>
                    <line x1="19" y1="60" x2="27" y2="60" stroke="#B91C1C" stroke-width="2"/>
                </svg>`,
            "vehicle-fuel": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <rect x="0" y="68" width="120" height="22" fill="#4A2C1D"/>
                    <path d="M22 56 L30 38 H66 L76 56 H86 V64 H16 V56 Z" fill="#B91C1C"/>
                    <path d="M33 41 H50 V52 H28 Z M54 41 H64 L71 52 H54 Z" fill="#FFFFFF"/>
                    <circle cx="32" cy="65" r="8" fill="#2C180E" stroke="#FFFFFF" stroke-width="2"/>
                    <circle cx="70" cy="65" r="8" fill="#2C180E" stroke="#FFFFFF" stroke-width="2"/>
                    <rect x="92" y="32" width="18" height="36" rx="3" fill="#FFFFFF" stroke="#3B2314" stroke-width="2"/>
                    <rect x="95" y="36" width="12" height="10" fill="#B91C1C"/>
                </svg>`,
            "seal-house": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <rect x="0" y="72" width="120" height="18" fill="#E6D5C4"/>
                    <rect x="26" y="38" width="58" height="34" fill="#FFFFFF" stroke="#3B2314" stroke-width="2"/>
                    <path d="M18 40 L55 18 L92 40 Z" fill="#633D26"/>
                    <rect x="34" y="46" width="18" height="16" fill="#D9C7B8" stroke="#3B2314" stroke-width="1.6"/>
                    <line x1="34" y1="54" x2="52" y2="54" stroke="#B91C1C" stroke-width="2.2"/>
                    <rect x="62" y="48" width="14" height="24" fill="#4A2C1D"/>
                    <circle cx="98" cy="58" r="10" fill="#633D26"/>
                    <rect x="88" y="46" width="20" height="4" rx="2" fill="#B91C1C"/>
                </svg>`,
            "mask-goggles": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <circle cx="60" cy="46" r="24" fill="#D7B194" stroke="#3B2314" stroke-width="2"/>
                    <path d="M36 42 C36 24 84 24 84 42 Z" fill="#3B2314"/>
                    <rect x="42" y="38" width="16" height="10" rx="4" fill="#FFFFFF" stroke="#3B2314" stroke-width="2"/>
                    <rect x="62" y="38" width="16" height="10" rx="4" fill="#FFFFFF" stroke="#3B2314" stroke-width="2"/>
                    <line x1="58" y1="43" x2="62" y2="43" stroke="#3B2314" stroke-width="2"/>
                    <path d="M42 52 H78 L72 67 H48 Z" fill="#FFFFFF" stroke="#B91C1C" stroke-width="2"/>
                    <circle cx="22" cy="24" r="2" fill="#7C6557"/>
                    <circle cx="96" cy="28" r="2.2" fill="#7C6557"/>
                    <circle cx="102" cy="56" r="1.8" fill="#7C6557"/>
                </svg>`,
            "livestock-safe": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <rect x="0" y="70" width="120" height="20" fill="#E6D5C4"/>
                    <rect x="74" y="38" width="34" height="32" fill="#FFFFFF" stroke="#633D26" stroke-width="2"/>
                    <path d="M70 40 L91 24 L112 40 Z" fill="#B91C1C"/>
                    <rect x="22" y="48" width="32" height="16" rx="5" fill="#633D26"/>
                    <rect x="14" y="42" width="12" height="10" rx="3" fill="#3B2314"/>
                    <line x1="26" y1="64" x2="26" y2="72" stroke="#3B2314" stroke-width="3"/>
                    <line x1="48" y1="64" x2="48" y2="72" stroke="#3B2314" stroke-width="3"/>
                    <path d="M56 54 H68 M64 50 L69 54 L64 58" stroke="#B91C1C" stroke-width="2.2" stroke-linecap="round"/>
                </svg>`,
            "evacuate-now": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <path d="M0 70 L24 30 L50 70 Z" fill="#4A2C1D"/>
                    <path d="M20 36 L24 30 L28 36" stroke="#B91C1C" stroke-width="3" stroke-linecap="round"/>
                    <rect x="0" y="70" width="120" height="20" fill="#E6D5C4"/>
                    <path d="M72 70 L92 40 L112 70 Z" fill="#B91C1C"/>
                    <path d="M87 70 L92 54 L97 70 Z" fill="#FFFFFF"/>
                    <circle cx="54" cy="48" r="4.5" fill="#3B2314"/>
                    <path d="M54 53 L54 63 L49 70 M54 63 L59 70 M48 57 L60 57" stroke="#3B2314" stroke-width="2.6" stroke-linecap="round"/>
                    <rect x="44" y="54" width="6" height="8" rx="1" fill="#B91C1C"/>
                </svg>`,
            "priority-vulnerable": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <rect x="0" y="72" width="120" height="18" fill="#E6D5C4"/>
                    <circle cx="40" cy="34" r="6" fill="#3B2314"/>
                    <path d="M40 41 L40 58 L34 72 M40 58 L46 72 M32 48 L52 48" stroke="#3B2314" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="64" cy="40" r="5" fill="#633D26"/>
                    <path d="M64 46 L64 60 L59 72 M64 60 L69 72 M56 50 L72 52" stroke="#633D26" stroke-width="2.6" stroke-linecap="round"/>
                    <line x1="74" y1="52" x2="74" y2="72" stroke="#3B2314" stroke-width="2.2" stroke-linecap="round"/>
                    <circle cx="88" cy="50" r="4.5" fill="#B91C1C"/>
                    <path d="M88 55 L88 64 L84 72 M88 64 L92 72" stroke="#B91C1C" stroke-width="2.4" stroke-linecap="round"/>
                </svg>`,
            "utilities-off": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <rect x="20" y="22" width="34" height="46" rx="4" fill="#FFFFFF" stroke="#3B2314" stroke-width="2"/>
                    <rect x="29" y="34" width="16" height="22" rx="2" fill="#3B2314"/>
                    <rect x="33" y="45" width="8" height="8" rx="1" fill="#B91C1C"/>
                    <text x="37" y="30" text-anchor="middle" font-size="7" font-weight="800" fill="#B91C1C">OFF</text>
                    <rect x="72" y="36" width="26" height="34" rx="8" fill="#633D26"/>
                    <rect x="79" y="28" width="12" height="8" rx="2" fill="#3B2314"/>
                    <circle cx="85" cy="24" r="4" fill="#B91C1C"/>
                    <line x1="80" y1="20" x2="90" y2="28" stroke="#FFFFFF" stroke-width="1.8"/>
                </svg>`,
            "bridge-lahar": `
                <svg viewBox="0 0 120 90" fill="none">
                    <rect width="120" height="90" fill="#FDF8F2"/>
                    <rect x="10" y="40" width="100" height="7" fill="#633D26"/>
                    <rect x="24" y="47" width="8" height="25" fill="#3B2314"/>
                    <rect x="88" y="47" width="8" height="25" fill="#3B2314"/>
                    <path d="M0 68 Q25 58 50 68 T100 68 T120 68 L120 90 L0 90 Z" fill="#4A2C1D"/>
                    <path d="M8 78 Q32 72 56 78 T112 78" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="60" cy="24" r="12" fill="#B91C1C"/>
                    <line x1="54" y1="18" x2="66" y2="30" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
                    <line x1="66" y1="18" x2="54" y2="30" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
                </svg>`
        };
        return scenes[key] || scenes["monitor-info"];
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
                            ${getGuideIllustration(item.illustration)}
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
        const scenes = {
            1: `
                <svg viewBox="0 0 280 340" fill="none">
                    <rect width="280" height="340" fill="#FDF8F2"/>
                    <circle cx="220" cy="52" r="24" fill="#FDE68A" opacity="0.7"/>
                    <path d="M0 215 L60 140 L124 215 Z" fill="#C9B29E"/>
                    <path d="M70 215 L165 82 L265 215 Z" fill="#5C3A21"/>
                    <ellipse cx="165" cy="70" rx="22" ry="9" fill="#FFFFFF" opacity="0.85"/>
                    <rect x="0" y="215" width="280" height="125" fill="#E8D8C8"/>
                    <path d="M0 262 L135 215 L175 215 L70 340 L0 340 Z" fill="#B99C82"/>
                    <!-- Pos Pengamatan -->
                    <rect x="172" y="180" width="76" height="52" rx="4" fill="#FFFFFF" stroke="#3B2314" stroke-width="2"/>
                    <path d="M164 182 L210 154 L256 182 Z" fill="#B91C1C"/>
                    <rect x="200" y="204" width="18" height="28" fill="#4A2C1D"/>
                    <line x1="210" y1="136" x2="210" y2="154" stroke="#3B2314" stroke-width="2.2"/>
                    <circle cx="210" cy="134" r="4" fill="#B91C1C"/>
                    <!-- Papan Titik Kumpul -->
                    <rect x="34" y="232" width="74" height="34" rx="5" fill="#3F6212"/>
                    <rect x="69" y="266" width="4" height="28" fill="#3B2314"/>
                    <text x="71" y="248" text-anchor="middle" font-size="8.5" font-weight="800" fill="#FFFFFF">TITIK KUMPUL</text>
                    <text x="71" y="259" text-anchor="middle" font-size="7.5" font-weight="700" fill="#ECF4E0">ZONA AMAN</text>
                    <!-- Warga tenang -->
                    <circle cx="145" cy="274" r="8" fill="#D7B194" stroke="#3B2314" stroke-width="1.8"/>
                    <path d="M135 284 H155 L158 314 H132 Z" fill="#FFFFFF" stroke="#3B2314" stroke-width="1.8"/>
                    <circle cx="176" cy="278" r="7" fill="#D7B194" stroke="#3B2314" stroke-width="1.8"/>
                    <path d="M167 287 H185 L187 314 H165 Z" fill="#B91C1C"/>
                </svg>`,
            2: `
                <svg viewBox="0 0 280 340" fill="none">
                    <rect width="280" height="340" fill="#F9EFE5"/>
                    <ellipse cx="168" cy="58" rx="34" ry="16" fill="#D6C6B8"/>
                    <ellipse cx="195" cy="42" rx="42" ry="18" fill="#B8A392"/>
                    <path d="M68 215 L165 82 L268 215 Z" fill="#5C3A21"/>
                    <ellipse cx="165" cy="84" rx="14" ry="4" fill="#D97706"/>
                    <rect x="0" y="215" width="280" height="125" fill="#E6D5C4"/>
                    <!-- Rumah & Mobil Siap -->
                    <rect x="24" y="186" width="84" height="58" fill="#FFFFFF" stroke="#3B2314" stroke-width="2"/>
                    <path d="M16 188 L66 154 L116 188 Z" fill="#633D26"/>
                    <rect x="54" y="210" width="22" height="34" fill="#4A2C1D"/>
                    <!-- Keluarga Siapkan Tas Siaga -->
                    <circle cx="148" cy="242" r="8.5" fill="#D7B194" stroke="#3B2314" stroke-width="1.8"/>
                    <path d="M136 252 H160 L163 292 H133 Z" fill="#B91C1C"/>
                    <rect x="172" y="256" width="32" height="36" rx="8" fill="#B91C1C" stroke="#3B2314" stroke-width="1.8"/>
                    <rect x="184" y="264" width="8" height="10" rx="2" fill="#FFFFFF"/>
                    <!-- Papan Radius -->
                    <rect x="196" y="182" width="66" height="28" rx="5" fill="#B45309"/>
                    <rect x="227" y="210" width="4" height="24" fill="#3B2314"/>
                    <text x="229" y="199" text-anchor="middle" font-size="8" font-weight="800" fill="#FFFFFF">WASPADA</text>
                </svg>`,
            3: `
                <svg viewBox="0 0 280 340" fill="none">
                    <rect width="280" height="340" fill="#F4E6DA"/>
                    <ellipse cx="170" cy="54" rx="46" ry="22" fill="#7C6557"/>
                    <ellipse cx="198" cy="36" rx="54" ry="24" fill="#5C3A21"/>
                    <path d="M58 210 L165 76 L272 210 Z" fill="#4A2C1D"/>
                    <path d="M158 78 Q174 114 188 144" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>
                    <path d="M168 78 Q148 112 136 140" stroke="#EA580C" stroke-width="3.5" stroke-linecap="round"/>
                    <rect x="0" y="210" width="280" height="130" fill="#E3D0BE"/>
                    <!-- Papan Jalur Evakuasi -->
                    <rect x="184" y="176" width="76" height="30" rx="5" fill="#B91C1C"/>
                    <rect x="220" y="206" width="4" height="30" fill="#3B2314"/>
                    <text x="222" y="190" text-anchor="middle" font-size="7.5" font-weight="800" fill="#FFFFFF">JALUR EVAKUASI</text>
                    <path d="M204 198 H238 M232 194 L239 198 L232 202" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
                    <!-- Warga bermasker bergerak -->
                    <circle cx="72" cy="242" r="9" fill="#D7B194" stroke="#3B2314" stroke-width="1.8"/>
                    <rect x="65" y="244" width="14" height="7" rx="2" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.2"/>
                    <path d="M60 253 H84 L88 298 H56 Z" fill="#FFFFFF" stroke="#3B2314" stroke-width="1.8"/>
                    <rect x="48" y="258" width="12" height="20" rx="4" fill="#B91C1C"/>
                    <circle cx="118" cy="252" r="8" fill="#D7B194" stroke="#3B2314" stroke-width="1.8"/>
                    <rect x="112" y="254" width="12" height="6" rx="2" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.2"/>
                    <path d="M108 262 H128 L131 298 H105 Z" fill="#633D26"/>
                </svg>`,
            4: `
                <svg viewBox="0 0 280 340" fill="none">
                    <rect width="280" height="340" fill="#F0DFD3"/>
                    <ellipse cx="165" cy="48" rx="58" ry="26" fill="#4A2C1D"/>
                    <ellipse cx="198" cy="30" rx="60" ry="26" fill="#2C180E"/>
                    <circle cx="165" cy="72" r="24" fill="#DC2626" opacity="0.45"/>
                    <path d="M48 205 L165 72 L274 205 Z" fill="#3B2314"/>
                    <path d="M156 72 Q170 40 164 20 M168 72 Q186 44 196 28" stroke="#F87171" stroke-width="4" stroke-linecap="round"/>
                    <path d="M158 76 Q142 118 124 166 M172 76 Q192 120 212 168" stroke="#DC2626" stroke-width="5.5" stroke-linecap="round"/>
                    <rect x="0" y="205" width="280" height="135" fill="#DFCBB8"/>
                    <!-- Tenda Pengungsian Titik Kumpul -->
                    <path d="M158 292 L208 224 L258 292 Z" fill="#B91C1C"/>
                    <path d="M192 292 L208 250 L224 292 Z" fill="#FFFFFF"/>
                    <rect x="26" y="202" width="76" height="30" rx="5" fill="#3F6212"/>
                    <rect x="62" y="232" width="4" height="34" fill="#3B2314"/>
                    <text x="64" y="216" text-anchor="middle" font-size="8" font-weight="800" fill="#FFFFFF">TITIK KUMPUL</text>
                    <text x="64" y="226" text-anchor="middle" font-size="7" font-weight="700" fill="#ECF4E0">ZONA EVAKUASI</text>
                    <!-- Petugas & Keluarga Mengungsi -->
                    <circle cx="110" cy="254" r="8" fill="#D7B194" stroke="#3B2314" stroke-width="1.8"/>
                    <path d="M99 264 H121 L124 306 H96 Z" fill="#B91C1C"/>
                    <circle cx="136" cy="264" r="6.5" fill="#D7B194" stroke="#3B2314" stroke-width="1.8"/>
                    <path d="M128 272 H144 L146 306 H126 Z" fill="#FFFFFF" stroke="#3B2314" stroke-width="1.6"/>
                </svg>`
        };
        return scenes[lvl] || scenes[3];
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
                <div class="poster-step-top">
                    <span class="poster-num-circle">${idx + 1}</span>
                    <div>
                        <h3>${step.title}</h3>
                        <p>${step.text}</p>
                    </div>
                </div>
                <div class="poster-step-art" aria-hidden="true">
                    ${getGuideIllustration(step.illustration)}
                </div>
            </article>
        `).join("");

        el.posterHeroScene.innerHTML = getPosterHeroScene(displayLvl);

        // Strip persiapan Tas Siaga (5 kartu interaktif di bawah poster)
        const checkedMap = readChecklist();
        const kitIcons = ["mask-goggles", "monitor-info", "emergency-bag", "pga-contact", "evac-route"];
        const kitItems = state.snapshot.emergencyKit.slice(0, 5);
        el.posterKitStrip.innerHTML = "";
        kitItems.forEach((item, idx) => {
            const isChecked = Boolean(checkedMap[item.id]);
            const card = document.createElement("button");
            card.type = "button";
            card.className = `poster-kit-card${isChecked ? " is-checked" : ""}`;
            card.innerHTML = `
                ${getGuideIllustration(kitIcons[idx % kitIcons.length])}
                <span>${item.label}</span>
                <span class="poster-kit-check">${isChecked ? "✓ Siap" : "Tandai siap"}</span>
            `;
            card.addEventListener("click", () => {
                const updated = readChecklist();
                updated[item.id] = !isChecked;
                saveChecklist(updated);
                renderChecklist();
                renderPoster();
            });
            el.posterKitStrip.appendChild(card);
        });
    }

    function readChecklist() {
        try {
            const raw = localStorage.getItem(CHECKLIST_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch (err) {
            return {};
        }
    }

    function saveChecklist(map) {
        try {
            localStorage.setItem(CHECKLIST_KEY, JSON.stringify(map));
        } catch (err) {
            // Abaikan error storage
        }
    }

    function renderChecklist() {
        const items = state.snapshot.emergencyKit;
        const checkedMap = readChecklist();
        let count = 0;

        el.emergencyChecklist.innerHTML = "";
        items.forEach((item) => {
            const checked = Boolean(checkedMap[item.id]);
            if (checked) count++;

            const li = document.createElement("li");
            li.innerHTML = `
                <label>
                    <input type="checkbox" ${checked ? "checked" : ""}>
                    <span>${item.label}</span>
                </label>
            `;
            li.querySelector("input").addEventListener("change", (e) => {
                const updated = readChecklist();
                updated[item.id] = e.target.checked;
                saveChecklist(updated);
                renderChecklist();
            });
            el.emergencyChecklist.appendChild(li);
        });

        el.checklistScore.textContent = `${count}/${items.length}`;
        renderSectionContent();
    }

    function renderZoneLeafletMap(volcano, origin) {
        if (!el.zoneLeafletMap || typeof window.L === "undefined") return;

        const volcanoPoint = [volcano.lat, volcano.lon];
        const pgaPoint = [volcano.pga.lat, volcano.pga.lon];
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
        createMarker(pgaPoint, "zone-marker--pga", volcano.pga.name, volcano.pga.address);
        createMarker(userPoint, "zone-marker--user", "Lokasi Anda", origin.name);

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

        window.L.polyline([userPoint, volcanoPoint, pgaPoint], {
            color: "#181713",
            weight: 2,
            opacity: 0.72,
            dashArray: "8 8"
        }).addTo(state.zoneLayers);

        setTimeout(() => {
            if (!state.zoneMap) return;
            state.zoneMap.invalidateSize();
            try {
                state.zoneMap.fitBounds(window.L.latLngBounds([
                    volcanoPoint,
                    pgaPoint,
                    userPoint
                ]).pad(0.18), {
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
        const distPga = haversineKm(origin.lat, origin.lon, pga.lat, pga.lon);
        const distSummit = haversineKm(origin.lat, origin.lon, volcano.lat, volcano.lon);
        const inDanger = distSummit <= volcano.hazardRadiusKm;
        const route = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lon}&destination=${pga.lat},${pga.lon}`;

        el.bandVolcanoName.textContent = volcano.name;
        el.bandStatusLevel.textContent = `Level ${lvl.roman} · ${lvl.name}`;
        el.bandRadius.textContent = `${volcano.hazardRadiusKm} km`;
        el.bandWind.textContent = volcano.windDirection;
        el.bandUpdated.textContent = formatDateTimeId(volcano.updatedAt);
        renderZoneLeafletMap(volcano, origin);

        if (el.mapVolcanoName) el.mapVolcanoName.textContent = volcano.name.replace("Gunung ", "");
        if (el.mapPgaName) el.mapPgaName.textContent = pga.name;
        if (el.mapUserName) el.mapUserName.textContent = origin.name.split("(")[0].trim();
        if (el.mapWind) el.mapWind.textContent = `Angin ${volcano.windDirection}`;
        if (el.radarVolcanoName) el.radarVolcanoName.textContent = volcano.name.replace("Gunung ", "").toUpperCase();
        if (el.radarPgaName) el.radarPgaName.textContent = pga.name.toUpperCase();
        if (el.radarUserName) el.radarUserName.textContent = origin.name.split("(")[0].trim().toUpperCase();
        if (el.radarWind) el.radarWind.textContent = volcano.windDirection;

        el.zoneStatusPill.textContent = inDanger ? "Dalam zona bahaya" : "Di luar zona bahaya";
        el.zoneStatusPill.className = `zone-status${inDanger ? " is-danger" : ""}`;
        el.zoneSummaryText.textContent = inDanger
            ? `Lokasi Anda masuk radius ${volcano.hazardRadiusKm} km. Ikuti arahan resmi dan segera arahkan diri ke jalur evakuasi terdekat.`
            : `Lokasi Anda masih berada di luar radius ${volcano.hazardRadiusKm} km. Tetap pantau pembaruan status dan arah angin.`;
        el.zoneSummitDistance.textContent = formatKm(distSummit);
        el.zonePgaDistance.textContent = formatKm(distPga);
        el.zoneRadius.textContent = `${volcano.hazardRadiusKm} km`;
        el.sectionMapsLink.href = route;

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

        const checkedMap = readChecklist();
        let checkedCount = 0;
        el.sectionEmergencyChecklist.innerHTML = "";
        state.snapshot.emergencyKit.forEach((item) => {
            const checked = Boolean(checkedMap[item.id]);
            if (checked) checkedCount++;
            const li = document.createElement("li");
            li.innerHTML = `
                <label>
                    <input type="checkbox" ${checked ? "checked" : ""}>
                    <span>${item.label}</span>
                </label>
            `;
            li.querySelector("input").addEventListener("change", (event) => {
                const updated = readChecklist();
                updated[item.id] = event.target.checked;
                saveChecklist(updated);
                renderChecklist();
                renderSectionContent();
            });
            el.sectionEmergencyChecklist.appendChild(li);
        });
        el.sectionChecklistScore.textContent = `${checkedCount}/${state.snapshot.emergencyKit.length}`;

        el.contactPgaName.textContent = pga.name;
        el.contactPgaPhone.textContent = pga.phone;
        el.contactMapsLink.href = route;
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
            renderHeroAndPga();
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

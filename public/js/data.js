/**
 * Siaga Magma — Dataset Seed Data (FALLBACK ONLY)
 * 
 * ⚠️ IMPORTANT FOR MAGMA API HACKATHON 2026:
 * This file contains SEED DATA for development and emergency fallback ONLY.
 * 
 * PRIMARY DATA SOURCE: MAGMA API via Laravel backend (/api/volcanoes)
 * 
 * Data Flow Priority:
 * 1. LIVE API: Laravel backend → MAGMA API (required by hackathon)
 * 2. CACHE: Browser localStorage (5-minute cache)
 * 3. FALLBACK: This seed data (acceptable as last resort)
 * 
 * This seed data is used ONLY when:
 * - API is unreachable during development
 * - Emergency fallback when all API sources fail
 * - Initial page load while API is being fetched
 * 
 * Integration: api-integration.js → app.js → this file (fallback)
 */

window.SIAGA_MAGMA_DATA = {
    sourceInfo: {
        provider: "PVMBG / MAGMA Indonesia (Seed Data - Fallback Only)",
        syncIntervalMinutes: 10,
        note: "This is fallback seed data. Real data comes from MAGMA API."
    },

    // Daftar Level Status Gunung Api di Indonesia (Resmi PVMBG)
    levels: {
        1: {
            level: 1,
            roman: "I",
            name: "Normal",
            posterBadge: "SIAP SIAGA SEJAK DINI",
            posterHeadline: "KENALI LANGKAH KESIAPSIAGAAN SAAT LEVEL I (NORMAL)",
            posterMotto: "Tetap Waspada, Kenali Lingkungan, Jaga Keselamatan Keluarga",
            shortDesc: "Aktivitas dasar vulkanik stabil",
            summary: "Tidak ada indikasi peningkatan aktivitas magma. Warga dapat beraktivitas normal namun tetap menjaga kewaspadaan.",
            badgeClass: "level-1",
            color: "#3F6212", // Earthy olive green for clear Normal contrast on warm white
            bgTint: "#F4F7EE",
            actions: [
                {
                    phase: "Kesiapsiagaan Harian",
                    items: [
                        {
                            illustration: "monitor-info",
                            title: "Pantau Informasi Resmi",
                            text: "Ikuti perkembangan aktivitas gunung api dari Pos Pengamatan setempat atau aplikasi Siaga Magma."
                        },
                        {
                            illustration: "evac-route",
                            title: "Kenali Jalur Evakuasi",
                            text: "Pelajari rute keluar desa dan lokasi titik kumpul aman terdekat dari rumah Anda."
                        },
                        {
                            illustration: "pga-contact",
                            title: "Catat Kontak Pos PGA",
                            text: "Simpan alamat Pos Pengamatan gunung api dan saluran komunikasi relawan desa setempat."
                        }
                    ]
                },
                {
                    phase: "Aktivitas di Sekitar Kawah",
                    items: [
                        {
                            illustration: "safe-zone-ban",
                            title: "Patuhi Batas Aman Kawah",
                            text: "Ikuti batas jarak aman wisata atau pendakian yang ditetapkan pengelola kawasan."
                        },
                        {
                            illustration: "rain-lahar",
                            title: "Waspada Lembah Sungai Saat Hujan",
                            text: "Hindari bermalam di aliran sungai berhulu puncak ketika hujan lebat berpotensi membawa lahar."
                        },
                        {
                            illustration: "emergency-bag",
                            title: "Rapikan Dokumen Penting Keluarga",
                            text: "Simpan KTP, KK, akta, dan catatan obat rutin dalam satu map kedap air yang mudah diambil."
                        }
                    ]
                }
            ]
        },
        2: {
            level: 2,
            roman: "II",
            name: "Waspada",
            posterBadge: "TINGKATKAN KEWASPADAAN!",
            posterHeadline: "KENALI LANGKAH PERSIAPAN SAAT LEVEL II (WASPADA)",
            posterMotto: "Jangan Panik, Siapkan Tas Siaga, Jauhi Area Rawan Kawah",
            shortDesc: "Peningkatan aktivitas seismik & visual",
            summary: "Terdapat aktivitas di atas level dasar (gempa vulkanik atau hembusan meningkat). Masyarakat diimbau tidak mendekati area radius bahaya.",
            badgeClass: "level-2",
            color: "#B45309", // Warm amber-brown
            bgTint: "#FEF6E7",
            actions: [
                {
                    phase: "Pembatasan Area",
                    items: [
                        {
                            illustration: "safe-zone-ban",
                            title: "Jauhi Radius Bahaya",
                            text: "Dilarang memasuki atau beraktivitas di dalam radius bahaya yang direkomendasikan PVMBG."
                        },
                        {
                            illustration: "ash-wind",
                            title: "Antisipasi Arah Hujan Abu",
                            text: "Perhatikan arah angin dominan karena hujan abu tipis berpeluang turun ke permukiman searah angin."
                        }
                    ]
                },
                {
                    phase: "Persiapan Keluarga",
                    items: [
                        {
                            illustration: "emergency-bag",
                            title: "Siapkan Tas Siaga Bencana",
                            text: "Kemas masker, senter, obat pribadi, air minum, dan dokumen penting di dalam map tahan air."
                        },
                        {
                            illustration: "vehicle-fuel",
                            title: "Cek Kendaraan & Bahan Bakar",
                            text: "Pastikan kendaraan dalam kondisi siap jalan dengan bahan bakar terisi minimal setengah tangki."
                        },
                        {
                            illustration: "evac-route",
                            title: "Ikuti Sosialisasi Evakuasi",
                            text: "Koordinasi bersama perangkat desa dan relawan mengenai barak pengungsian terdekat."
                        },
                        {
                            illustration: "mask-goggles",
                            title: "Sediakan Masker & Air Bersih",
                            text: "Siapkan stok masker dan air minum kemasan di rumah untuk mengantisipasi hujan abu."
                        }
                    ]
                }
            ]
        },
        3: {
            level: 3,
            roman: "III",
            name: "Siaga",
            posterBadge: "BERSIAP EVAKUASI!",
            posterHeadline: "KENALI LANGKAH KESELAMATAN SAAT LEVEL III (SIAGA)",
            posterMotto: "Lindungi Rumah, Amankan Keluarga, Siap Mengungsi Kapan Saja",
            shortDesc: "Erupsi berpeluang terjadi dalam waktu dekat",
            summary: "Terjadi peningkatan aktivitas vulkanik signifikan disertai guguran lava, awan panas, atau gempa vulkanik intensif. Warga di zona rawan harus bersiap evakuasi.",
            badgeClass: "level-3",
            color: "#C2410C", // Deep terracotta-red
            bgTint: "#FFF1EA",
            actions: [
                {
                    phase: "Tindakan Segera di Rumah",
                    items: [
                        {
                            illustration: "emergency-bag",
                            title: "Finalisasi Tas Siaga Keluarga",
                            text: "Masukkan dokumen kependudukan, obat rutin, serta perlengkapan bayi atau lansia ke tas yang mudah diraih."
                        },
                        {
                            illustration: "seal-house",
                            title: "Tutup Ventilasi & Bak Air",
                            text: "Rapatkan jendela, celah pintu, dan tutup penampungan air bersih agar tidak tercemar abu vulkanik."
                        },
                        {
                            illustration: "mask-goggles",
                            title: "Gunakan Masker & Pelindung Mata",
                            text: "Selalu pakai masker N95/medis dan kacamata pelindung saat beraktivitas di luar rumah."
                        }
                    ]
                },
                {
                    phase: "Kesiapan Evakuasi",
                    items: [
                        {
                            illustration: "safe-zone-ban",
                            title: "Kosongkan Zona Rawan",
                            text: "Hentikan seluruh aktivitas di dalam radius rekomendasi bahaya dan sepanjang aliran sungai berhulu puncak."
                        },
                        {
                            illustration: "livestock-safe",
                            title: "Amankan Hewan Ternak",
                            text: "Pindahkan ternak ke kandang evakuasi di luar wilayah terdampak agar tidak menghambat evakuasi warga."
                        },
                        {
                            illustration: "evacuate-now",
                            title: "Siap Mengungsi Saat Sirine Berbunyi",
                            text: "Segera menuju barak atau pos pengungsian resmi begitu sirine peringatan atau arahan petugas diberikan."
                        }
                    ]
                }
            ]
        },
        4: {
            level: 4,
            roman: "IV",
            name: "Awas",
            posterBadge: "JANGAN PANIK! EVAKUASI SEGERA",
            posterHeadline: "KENALI LANGKAH EVAKUASI SAAT LEVEL IV (AWAS)",
            posterMotto: "Tetap Tenang, Segera Evakuasi, Selamatkan Diri dan Sesama",
            shortDesc: "Ancaman erupsi utama / sedang berlangsung",
            summary: "Kondisi darurat tertinggi! Erupsi besar sedang berlangsung atau segera terjadi dengan potensi awan panas guguran, lontaran batu pijar, dan hujan abu lebat.",
            badgeClass: "level-4",
            color: "#B91C1C", // Crimson red
            bgTint: "#FEECEC",
            actions: [
                {
                    phase: "Evakuasi Wajib & Prioritas Keselamatan",
                    items: [
                        {
                            illustration: "evacuate-now",
                            title: "Segera Evakuasi Keluar Zona Bahaya",
                            text: "Tinggalkan area terdampak sekarang juga menuju titik pengungsian resmi melalui jalur evakuasi."
                        },
                        {
                            illustration: "priority-vulnerable",
                            title: "Prioritaskan Kelompok Rentan",
                            text: "Dahulukan anak-anak, ibu hamil, lansia, dan penyandang disabilitas saat menuju kendaraan evakuasi."
                        },
                        {
                            illustration: "utilities-off",
                            title: "Matikan Listrik & Lepas Gas",
                            text: "Turunkan MCB listrik dan cabut regulator tabung gas sebelum meninggalkan rumah agar aman dari kebakaran."
                        }
                    ]
                },
                {
                    phase: "Perlindungan Saat Hujan Abu & Lahar",
                    items: [
                        {
                            illustration: "mask-goggles",
                            title: "Lindungi Pernapasan & Kulit",
                            text: "Kenakan masker N95 atau kain basah di hidung-mulut serta pakaian lengan panjang dan kacamata."
                        },
                        {
                            illustration: "bridge-lahar",
                            title: "Jauhi Jembatan & Aliran Lahar",
                            text: "Hindari melintasi jembatan atau tepi sungai saat hujan deras karena banjir lahar dingin dapat menerjang tiba-tiba."
                        },
                        {
                            illustration: "monitor-info",
                            title: "Tunggu Arahan Resmi Sebelum Pulang",
                            text: "Jangan kembali ke rumah sampai otoritas resmi menyatakan kondisi sudah aman terkendali."
                        }
                    ]
                }
            ]
        }
    },

    // Daftar Tas Siaga (Checklist Interaktif Warga)
    emergencyKit: [
        {
            id: "kit-masker",
            title: "Masker N95 & Pelindung Pernapasan",
            description: "Abu vulkanik mengandung partikel silika tajam yang berbahaya bagi paru-paru. Masker N95/P2 dapat menyaring 95% partikel halus. Kacamata pelindung mencegah iritasi mata akibat debu abu.",
            icon: "kit-1-masker.jpg",
            priority: "Sangat Penting"
        },
        {
            id: "kit-dokumen",
            title: "Dokumen Penting dalam Plastik Kedap Air",
            description: "KTP, KK, akta kelahiran, ijazah, sertifikat tanah, dan buku tabungan perlu diamankan dalam plastik/tas kedap air. Dokumen ini penting untuk akses bantuan pemerintah, klaim asuransi, dan identifikasi di pengungsian.",
            icon: "kit-2-dokumen.jpg",
            priority: "Sangat Penting"
        },
        {
            id: "kit-air",
            title: "Air & Makanan Darurat (3 Hari)",
            description: "Siapkan 2 liter air per orang per hari dan makanan tahan lama (mie instan, biskuit kaleng, susu UHT). Saat erupsi, distribusi logistik terhambat abu dan jalur terputus. Minimal 3 hari persediaan untuk bertahan mandiri.",
            icon: "kit-3-air-makanan.jpg",
            priority: "Sangat Penting"
        },
        {
            id: "kit-p3k",
            title: "Kotak P3K & Obat Rutin Keluarga",
            description: "Perban, antiseptik, obat diare, obat demam, inhaler (jika ada asma), dan obat resep rutin keluarga (diabetes, hipertensi). Abu vulkanik dapat memicu gangguan pernapasan dan pencernaan. P3K membantu tangani luka ringan saat evakuasi.",
            icon: "kit-4-p3k.jpg",
            priority: "Penting"
        },
        {
            id: "kit-senter",
            title: "Senter, Baterai & Power Bank",
            description: "Erupsi sering terjadi malam hari atau menyebabkan gelap gulita akibat abu tebal. Senter/lampu kepala dan power bank terisi penuh penting untuk komunikasi darurat, navigasi evakuasi, dan akses informasi melalui HP.",
            icon: "kit-5-senter.jpg",
            priority: "Penting"
        },
        {
            id: "kit-uang",
            title: "Uang Tunai & Pakaian Ganti Hangat",
            description: "ATM dan mesin EDC sering tidak berfungsi saat bencana. Uang tunai secukupnya (Rp 500rb-1jt) untuk kebutuhan mendesak. Pakaian lengan panjang, jaket, dan celana panjang melindungi kulit dari abu panas dan cuaca dingin di pengungsian.",
            icon: "kit-5-senter.jpg",
            priority: "Penting"
        }
    ],

    // Daftar Wilayah / Tempat Tinggal Umum (Memudahkan warga memilih lokasi tanpa GPS)
    residences: [
        { id: "loc-sleman-pakem", name: "Kec. Pakem, Sleman (DI Yogyakarta)", lat: -7.6656, lon: 110.4184 },
        { id: "loc-sleman-cangkringan", name: "Kec. Cangkringan, Sleman (DI Yogyakarta)", lat: -7.6481, lon: 110.4539 },
        { id: "loc-magelang-dukun", name: "Kec. Dukun, Magelang (Jawa Tengah)", lat: -7.5472, lon: 110.3361 },
        { id: "loc-lumajang-pronojwo", name: "Kec. Pronojiwo, Lumajang (Jawa Timur)", lat: -8.2156, lon: 112.9344 },
        { id: "loc-lumajang-candipuro", name: "Kec. Candipuro, Lumajang (Jawa Timur)", lat: -8.1489, lon: 113.0628 },
        { id: "loc-agam-sungaipuar", name: "Kec. Sungai Pua, Agam (Sumatera Barat)", lat: -0.3547, lon: 100.4186 },
        { id: "loc-flotim-wulanggitang", name: "Kec. Wulanggitang, Flores Timur (NTT)", lat: -8.5311, lon: 122.7422 },
        { id: "loc-halbar-ibu", name: "Kec. Ibu, Halmahera Barat (Maluku Utara)", lat: 1.4919, lon: 127.5303 },
        { id: "loc-karangasem-rendang", name: "Kec. Rendang, Karangasem (Bali)", lat: -8.4239, lon: 115.4369 },
        { id: "loc-probolinggo-sukapura", name: "Kec. Sukapura, Probolinggo (Jawa Timur)", lat: -7.8825, lon: 113.0258 },
        { id: "loc-serang-anyer", name: "Kec. Anyer, Serang (Banten)", lat: -6.0717, lon: 105.9183 }
    ],

    // Daftar Gunung Api Indonesia
    volcanoes: [
        {
            id: "merapi",
            name: "Gunung Merapi",
            province: "DI Yogyakarta & Jawa Tengah",
            elevationM: 2968,
            lat: -7.5407,
            lon: 110.4457,
            currentLevel: 3,
            hazardRadiusKm: 7,
            hazardNote: "Potensi awan panas guguran di sektor selatan–barat daya (Sungai Boyong, Bedog, Krasak, Bebeng) sejauh maksimal 7 km.",
            visualActivity: "Asap kawah putih tipis–tebal setinggi 50–150 m; guguran lava teramati ke arah Kali Bebeng.",
            seismicSummary: "34 gempa guguran, 12 gempa hybrid/fase banyak, dan 4 gempa vulkanik dangkal dalam 24 jam terakhir.",
            windDirection: "Barat Daya – Selatan",
            updatedAt: "2026-12-10T22:15:00+07:00",
            pga: {
                name: "Pos PGA Kaliurang",
                address: "Jl. Kaliurang KM 22, Hargobinangun, Pakem, Sleman",
                lat: -7.5964,
                lon: 110.4258,
                elevationM: 920,
                phone: "(0274) 895-210 / Radio VHF 152.350 MHz"
            },
            history: [
                { date: "2025-11-05", level: 2, note: "Status Waspada, aktivitas seismik dasar stabil." },
                { date: "2026-02-14", level: 3, note: "Kenaikan status ke Siaga akibat pertumbuhan kubah lava barat daya." },
                { date: "2026-05-20", level: 3, note: "Guguran lava pijar berulang ke hulu Kali Krasak." },
                { date: "2026-08-11", level: 3, note: "Intensitas gempa fase banyak meningkat; radius 7 km dipertahankan." },
                { date: "2026-10-03", level: 3, note: "Awan panas guguran jarak luncur 2,5 km ke arah barat daya." },
                { date: "2026-12-10", level: 3, note: "Status Siaga aktif; pemantauan deformasi terus berlangsung." }
            ]
        },
        {
            id: "lewotobi-laki",
            name: "Gunung Lewotobi Laki-laki",
            province: "Nusa Tenggara Timur",
            elevationM: 1584,
            lat: -8.5419,
            lon: 122.7683,
            currentLevel: 4,
            hazardRadiusKm: 8,
            hazardNote: "Dilarang beraktivitas dalam radius 7 km serta sektoral 8 km arah barat daya–timur laut. Waspada banjir lahar hujan.",
            visualActivity: "Kolom abu kelabu tebal mencapai 1.200 m di atas puncak condong ke arah barat daya.",
            seismicSummary: "Tremor menerus, 9 gempa letusan, dan 18 gempa vulkanik dalam tercatat dalam 24 jam.",
            windDirection: "Barat Daya",
            updatedAt: "2026-12-10T22:05:00+07:00",
            pga: {
                name: "Pos PGA Lewotobi",
                address: "Desa Pululera, Kec. Wulanggitang, Flores Timur",
                lat: -8.5236,
                lon: 122.7492,
                elevationM: 430,
                phone: "(0383) 231-409 / Radio VHF 151.800 MHz"
            },
            history: [
                { date: "2026-01-10", level: 2, note: "Peningkatan gempa vulkanik dangkal di awal tahun." },
                { date: "2026-03-19", level: 3, note: "Erupsi eksplosif disertai lontaran pijar; status naik ke Siaga." },
                { date: "2026-06-08", level: 4, note: "Status dinaikkan ke Awas akibat eskalasi letusan beruntun." },
                { date: "2026-08-22", level: 3, note: "Aktivitas sempat menurun ke Siaga pasca pelepasan energi." },
                { date: "2026-11-04", level: 4, note: "Erupsi signifikan kembali terjadi; status dinaikkan ke Awas." },
                { date: "2026-12-10", level: 4, note: "Status Awas masih berlaku; warga zona merah tetap di pos pengungsian." }
            ]
        },
        {
            id: "semeru",
            name: "Gunung Semeru",
            province: "Jawa Timur",
            elevationM: 3676,
            lat: -8.1077,
            lon: 112.9224,
            currentLevel: 3,
            hazardRadiusKm: 5,
            hazardNote: "Waspada sektor tenggara sepanjang Besuk Kobokan sejauh 13 km dari puncak serta 500 m dari sempadan sungai.",
            visualActivity: "Teramati letusan abu putih-kelabu setinggi 600 m dari Kawah Jonggring Saloko.",
            seismicSummary: "46 gempa letusan/erupsi, 7 gempa guguran, dan 3 getaran banjir lahar.",
            windDirection: "Utara – Timur Laut",
            updatedAt: "2026-12-10T21:50:00+07:00",
            pga: {
                name: "Pos PGA Gunung Sawur",
                address: "Dusun Poncosumo, Sumberwuluh, Candipuro, Lumajang",
                lat: -8.1614,
                lon: 113.0256,
                elevationM: 750,
                phone: "(0334) 571-118 / Radio VHF 153.125 MHz"
            },
            history: [
                { date: "2025-12-01", level: 3, note: "Aktivitas letusan Strombolian rutin dan awan panas Besuk Kobokan." },
                { date: "2026-03-10", level: 2, note: "Penurunan sementara ke Waspada saat intensitas guguran mereda." },
                { date: "2026-06-15", level: 2, note: "Letusan minor terpantau 300–500 m; radius aman tetap dijaga." },
                { date: "2026-09-02", level: 3, note: "Peningkatan awan panas guguran; status kembali ke Siaga." },
                { date: "2026-11-18", level: 3, note: "Curah hujan tinggi memicu potensi lahar dingin di DAS Rejali." },
                { date: "2026-12-10", level: 3, note: "Status Siaga aktif dengan pengawasan intensif aliran lahar." }
            ]
        },
        {
            id: "marapi",
            name: "Gunung Marapi",
            province: "Sumatera Barat",
            elevationM: 2891,
            lat: -0.3811,
            lon: 100.4736,
            currentLevel: 2,
            hazardRadiusKm: 3,
            hazardNote: "Masyarakat dan pendaki dilarang beraktivitas dalam radius 3 km dari Kawah Verbeek; waspadai aliran sungai berhulu puncak.",
            visualActivity: "Hembusan asap putih tipis setinggi 100–250 m di atas puncak.",
            seismicSummary: "5 gempa hembusan, 2 gempa vulkanik dalam, dan 1 tektonik lokal.",
            windDirection: "Timur – Tenggara",
            updatedAt: "2026-12-10T21:40:00+07:00",
            pga: {
                name: "Pos PGA Bukittinggi",
                address: "Jl. Prof. Hazairin No. 168, Belakang Balok, Bukittinggi",
                lat: -0.3145,
                lon: 100.3782,
                elevationM: 925,
                phone: "(0752) 224-11 / Radio VHF 150.900 MHz"
            },
            history: [
                { date: "2025-10-12", level: 3, note: "Erupsi abu berulang dan ancaman banjir bandang lahar dingin." },
                { date: "2026-01-25", level: 3, note: "Aktivitas hembusan tekanan tinggi dari Kawah Verbeek." },
                { date: "2026-04-30", level: 2, note: "Energi vulkanik menurun bertahap; status diturunkan ke Waspada." },
                { date: "2026-07-18", level: 2, note: "Hembusan gas belerang teramati ringan." },
                { date: "2026-10-20", level: 2, note: "Kondisi stabil pada Level II Waspada." },
                { date: "2026-12-10", level: 2, note: "Status Waspada bertahan; radius 3 km tetap steril." }
            ]
        },
        {
            id: "ibu",
            name: "Gunung Ibu",
            province: "Maluku Utara",
            elevationM: 1325,
            lat: 1.4881,
            lon: 127.6308,
            currentLevel: 3,
            hazardRadiusKm: 4,
            hazardNote: "Larangan aktivitas pada radius 4 km dan perluasan sektoral 5 km ke arah bukaan kawah utara.",
            visualActivity: "Erupsi abu kelabu setinggi 700 m disertai sinar api samar pada malam hari.",
            seismicSummary: "28 gempa letusan dan 19 gempa hembusan dalam 24 jam.",
            windDirection: "Barat – Barat Laut",
            updatedAt: "2026-12-10T22:20:00+07:00",
            pga: {
                name: "Pos PGA Gam Ici (Ibu)",
                address: "Desa Gam Ici, Kec. Ibu, Halmahera Barat",
                lat: 1.4889,
                lon: 127.5436,
                elevationM: 48,
                phone: "(0922) 210-88 / Radio VHF 152.750 MHz"
            },
            history: [
                { date: "2026-01-05", level: 3, note: "Aktivitas erupsi eksplosif skala sedang berkelanjutan." },
                { date: "2026-04-12", level: 4, note: "Peningkatan tinggi kolom abu > 3 km; status sempat Awas." },
                { date: "2026-07-03", level: 3, note: "Intensitas letusan mereda ke pola reguler; turun ke Siaga." },
                { date: "2026-09-21", level: 3, note: "Letusan harian 400–800 m berlangsung konsisten." },
                { date: "2026-12-10", level: 3, note: "Status Siaga aktif; pembagian masker terus disiagakan." }
            ]
        },
        {
            id: "bromo",
            name: "Gunung Bromo",
            province: "Jawa Timur",
            elevationM: 2329,
            lat: -7.9425,
            lon: 112.9530,
            currentLevel: 2,
            hazardRadiusKm: 1,
            hazardNote: "Pengunjung dan warga dilarang memasuki radius 1 km dari bibir kawah aktif Gunung Bromo.",
            visualActivity: "Asap putih tipis–sedang setinggi 50–150 m disertai bau belerang ringan.",
            seismicSummary: "Tremor menerus amplitudo 0,5–2 mm dan 3 gempa hembusan.",
            windDirection: "Barat",
            updatedAt: "2026-12-10T21:10:00+07:00",
            pga: {
                name: "Pos PGA Cemoro Lawang",
                address: "Dusun Cemoro Lawang, Ngadisari, Sukapura, Probolinggo",
                lat: -7.9178,
                lon: 112.9614,
                elevationM: 2215,
                phone: "(0335) 541-012 / Radio VHF 151.450 MHz"
            },
            history: [
                { date: "2025-11-15", level: 2, note: "Kondisi Waspada stabil di kawasan Kaldera Tengger." },
                { date: "2026-02-28", level: 2, note: "Fluktuasi tremor ringan akibat dinamika fluida kawah." },
                { date: "2026-06-14", level: 1, note: "Sempat turun ke Normal saat aktivitas hembusan minim." },
                { date: "2026-09-29", level: 2, note: "Kembali ke Waspada karena peningkatan asap kawah dan tremor." },
                { date: "2026-12-10", level: 2, note: "Status Waspada; wisata lautan pasir dibuka di luar radius 1 km." }
            ]
        },
        {
            id: "agung",
            name: "Gunung Agung",
            province: "Bali",
            elevationM: 3142,
            lat: -8.3433,
            lon: 115.5071,
            currentLevel: 1,
            hazardRadiusKm: 2,
            hazardNote: "Status Normal. Pendaki tetap diimbau tidak bermalam di tepi kawah dan selalu melapor ke pos pendakian.",
            visualActivity: "Puncak cerah; tidak teramati asap kawah yang signifikan.",
            seismicSummary: "1 gempa tektonik jauh; tidak tercatat gempa vulkanik dangkal maupun dalam.",
            windDirection: "Timur",
            updatedAt: "2026-12-10T20:45:00+07:00",
            pga: {
                name: "Pos PGA Rendang",
                address: "Desa Rendang, Kec. Rendang, Karangasem, Bali",
                lat: -8.4264,
                lon: 115.4322,
                elevationM: 520,
                phone: "(0363) 212-90 / Radio VHF 152.100 MHz"
            },
            history: [
                { date: "2025-12-10", level: 1, note: "Aktivitas vulkanik berada pada tingkat dasar (Normal)." },
                { date: "2026-04-04", level: 1, note: "Pemantauan deformasi GPS menunjukkan tubuh gunung stabil." },
                { date: "2026-08-19", level: 1, note: "Nihil anomali termal satelit dan seismik." },
                { date: "2026-12-10", level: 1, note: "Status Normal; aktivitas masyarakat dan wisata berjalan normal." }
            ]
        },
        {
            id: "krakatau",
            name: "Gunung Anak Krakatau",
            province: "Lampung (Selat Sunda)",
            elevationM: 157,
            lat: -6.1021,
            lon: 105.4230,
            currentLevel: 2,
            hazardRadiusKm: 5,
            hazardNote: "Nelayan, wisatawan, dan kapal dilarang mendekat dalam radius 5 km dari kawah aktif.",
            visualActivity: "Asap putih tipis setinggi 50–100 m; kondisi laut di sekitar kepulauan terpantau normal.",
            seismicSummary: "4 gempa low-frequency dan 2 gempa hembusan dalam 24 jam.",
            windDirection: "Barat Laut",
            updatedAt: "2026-12-10T21:30:00+07:00",
            pga: {
                name: "Pos PGA Pasauran",
                address: "Jl. Raya Karang Bolong KM 139, Pasauran, Cinangka, Serang",
                lat: -6.2244,
                lon: 105.8453,
                elevationM: 25,
                phone: "(0254) 650-044 / Radio VHF 153.400 MHz"
            },
            history: [
                { date: "2026-01-18", level: 3, note: "Erupsi abu dan pijar di awal tahun; status Siaga." },
                { date: "2026-05-09", level: 2, note: "Aktivitas mereda; status diturunkan ke Level II Waspada." },
                { date: "2026-08-27", level: 2, note: "Gempa hembusan sesekali tanpa erupsi abu." },
                { date: "2026-12-10", level: 2, note: "Status Waspada; pemantauan pasang surut Selat Sunda aktif." }
            ]
        }
    ]
};

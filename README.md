# Siaga Magma

Aplikasi web peringatan dini gunung api untuk warga yang tinggal di sekitar kawasan rawan bencana gunung berapi di Indonesia, dengan tampilan 1 halaman minimalis bernuansa **merah, putih, dan coklat**.

## Fitur Utama

1. **Pemilihan Gunung Api Terdekat atau Tempat Tinggal**
   - Pilih wilayah tempat tinggal dari daftar kecamatan atau deteksi otomatis menggunakan **GPS**.
   - Pilih gunung api secara langsung beserta perhitungan jarak otomatis menggunakan rumus Haversine.
2. **Status Terkini & Visual Gunung Dinamis**
   - Tampilan 1 layar penuh dengan latar gunung api realistis dan efek visual dinamis (kabut, asap belerang, pendar magma, aliran lava, dan bara api) yang berubah mengikuti **Level I (Normal)** hingga **Level IV (Awas)**.
   - Menampilkan radius bahaya, status posisi warga (di luar atau di dalam radius bahaya), arah angin, serta waktu pembaruan terakhir.
3. **Jarak ke Pos Pengamatan Gunung Api (PGA)**
   - Menampilkan jarak dari lokasi warga ke Pos PGA dan ke puncak kawah, alamat pos, kontak/frekuensi radio, serta tautan rute peta.
4. **Tren Riwayat Perubahan Status**
   - Grafik langkah (*step-line*) interaktif yang merekam perubahan level status gunung api dari waktu ke waktu; tiap titik dapat diklik untuk membaca tanggal dan catatan kejadian.
5. **Poster Infografis Panduan Visual (Level I–IV)**
   - Panduan tindakan warga disusun bergaya poster infografis visual lengkap dengan **6 langkah bernomor**, ilustrasi adegan untuk setiap level, dan **5 kartu persiapan Tas Siaga** interaktif.
6. **Ketahanan Cadangan Darurat (Offline/Error Fallback)**
   - Snapshot data terakhir disimpan otomatis ke `localStorage`. Apabila sumber data utama mengalami gangguan, aplikasi tetap menampilkan status gunung api, jarak pos pengamatan, tren riwayat, dan panduan keselamatan lengkap beserta waktu pembaruan terakhirnya.

## Struktur Berkas

```text
├── index.html          # Halaman utama 1 layar penuh + panel informasi & modal poster panduan
├── css/
│   └── styles.css      # Desain responsif tema merah, putih, dan coklat
├── js/
│   ├── data.js         # Dataset gunung api, pos PGA, wilayah warga, riwayat, & panduan Level I–IV
│   └── app.js          # Kalkulasi jarak, kanvas efek gunung, grafik tren SVG, poster, & cache lokal
└── assets/
    └── volcano-calm.jpg
```

## Cara Menjalankan Secara Lokal

Buka langsung [index.html](index.html) di browser, atau jalankan server statis lokal:

```bash
python -m http.server 8095 --bind 127.0.0.1
```

Lalu akses `http://127.0.0.1:8095`.

## Rencana Integrasi Backend (Tahap Berikutnya)

- **Laravel**: Menyediakan API `/api/volcanoes` dan menyematkan tampilan frontend ke Blade view.
- **Supabase**: Menyimpan data status gunung api, riwayat perubahan level, dan koordinat Pos PGA secara *realtime* dengan mekanisme sinkronisasi ke *cache* lokal browser.

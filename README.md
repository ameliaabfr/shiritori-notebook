# Shiritori — Notebook Word Game

Game web statis berbasis HTML, CSS, dan JavaScript. Tidak membutuhkan instalasi atau backend.

## Menjalankan
Buka `index.html` di browser modern (Chrome, Edge, Firefox, atau Safari).

## Mempublikasikan agar bisa dibuka lewat tautan
1. Buat repository GitHub baru, misalnya `shiritori-notebook`.
2. Upload **semua isi folder ini** (`index.html`, `style.css`, `app.js`, `README.md`) ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu Save.
5. Tunggu GitHub Pages selesai menerbitkan situs. URL publik akan muncul di bagian Pages.

## Fitur yang sudah tersedia
- Mode Latihan, Normal (25 detik), dan Lanjutan (15 detik; jawaban pemain minimal 3 suku kata).
- Permainan bergiliran bot dan pemain dengan aturan sambungan suku kata terakhir.
- Validasi kata, larangan pengulangan, hitung RP, dan penyimpanan RP/inventaris via Local Storage.
- Toko, inventaris, kartu Ganti Acak, Ganti Pilihan, dan Lewati.
- Jeda, lanjutkan, ulangi, dan layar game over.

## Catatan penting sebelum disebut rilis final
- **Kamus saat ini adalah daftar kosakata prototipe**, bukan integrasi resmi atau daftar lengkap KBBI. Pemenggalan suku kata disiapkan manual dan masih perlu diverifikasi. Jangan mengklaim seluruh kata sudah tervalidasi KBBI. Untuk rilis publik/akademik, ganti atau lengkapi dengan sumber data KBBI yang akses dan lisensinya memang diizinkan.
- Kontrol musik dan efek suara sudah tersedia sebagai toggle antarmuka, tetapi berkas/audio playback belum ditambahkan.
- RP, inventaris, dan preferensi tersimpan di browser/perangkat yang sama melalui Local Storage; tidak otomatis tersinkron antarperangkat.
- Tombol Keluar memberi petunjuk menutup tab karena browser umumnya tidak mengizinkan halaman menutup tab yang dibuka langsung oleh pengguna.

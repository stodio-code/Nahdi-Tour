# Catatan Serah Terima: Sesi Cloud ke Sesi Lokal

Ditulis 26 Desember 2026. Baca bersama `CLAUDE.md` (checklist artikel). File ini hanya ada di branch `ccr-7db9a041-qluaok`. **Jangan merge ke `main`**: Vercel akan menayangkannya di nahditour.com/HANDOFF.md.

## 1. Peran dan gaya kerja yang diminta pemilik situs

- Bertindak sebagai critical thinking partner dan fact checker. Bedakan Fakta, Asumsi, Inference, Opini, Prediksi. Beri label klaim: False, Unverified, Unknown, Likely, High confidence.
- Masalah penting ditaruh di depan. Struktur jawaban: Bottom Line, temuan, risiko, rekomendasi, langkah berikutnya.
- Sebelum menulis artikel baru: **kirim rancangan dulu** (headline, struktur, elemen SEO/GEO, foto hero), tunggu persetujuan, baru bangun halaman.
- Setelah disetujui, alurnya: commit, PR, tunggu CI hijau, merge, lalu verifikasi di situs live. Pemilik sudah mengizinkan "buat PR dan langsung merge" untuk artikel. Untuk pembaruan dari pengingat terjadwal, **minta persetujuan dulu sebelum PR/merge**.

## 2. Aturan konten (wajib)

- **Tidak ada em-dash (—) di artikel.** Cek dengan `grep -c "—" <file>`.
- Nama konsultan di CTA harus persis **"Abu Aisyah Yap"**. WhatsApp: `6281314542357`.
- Foto: tidak boleh menampilkan perempuan tanpa hijab syar'i. Pakai foto berlisensi bebas atau aset yang sudah ada di `assets/`, cantumkan atribusi bila lisensinya meminta.
- Setiap fakta penting diberi nomor sumber `[n]` dan daftar sumber di akhir. Yang tidak bisa diverifikasi diberi label atau tidak dimuat.
- Gunakan nama lembaga terkini: **Kementerian Haji dan Umrah (Kemenhaj)**, bukan Kemenag, untuk urusan haji dan umrah sejak 2025. Cek izin PPIU lewat **aplikasi Satu Haji** (Layanan, Umrah & Haji Khusus, Penyelenggara Umrah (PPIU)), bukan SIPATUH.
- Template artikel subfolder terbaru: `biaya-umrah-termurah-29-juta-cara-cek-harga-wajar/index.html` atau `kbihu-dicabut-cara-cek-biro-haji-resmi/index.html` (hero, Jawaban Singkat, Ringkasan Fakta, bagian bernomor, glosarium, FAQ, CTA, sumber; JSON-LD NewsArticle, BreadcrumbList, DefinedTermSet, FAQPage).

## 3. Status pekerjaan terakhir

- **PR #18 (merged, live):** artikel baru "Biaya Umrah Termurah Rp29,6 Juta" (`biaya-umrah-termurah-29-juta-cara-cek-harga-wajar/`), pembaruan `bedah-transparansi-biaya-paket-umrah.html` dan `cara-memilih-travel-umrah-terpercaya.html` ke acuan Kemenhaj, perbaikan `<main>` ganda di artikel KBIHU, dan tombol CTA tanpa garis bawah di 10 halaman subfolder.
- **PR #17 (merged, live):** artikel KBIHU, `robots.txt`.
- **PR #16 (merged, live):** pembaruan jadwal pelunasan di artikel Jadwal Haji 2027.
- Pemeriksa: `node scripts/check-articles.mjs` (24 artikel, 0 bermasalah per 25 Desember 2026).

## 4. Isu terbuka

1. **Paket Mutiara Sunnah "Umrah Easy Walk Juni 2027" dijual Rp27,5 juta** (`layanan-cards.js`, id `reguler-ms-easywalk`), di bawah acuan Kemenhaj Rp29,6 juta. Artikel Rp29,6 juta sengaja tidak menyebut paket mitra. Langkah: pemilik menanyakan rincian biaya dan status laporan ke Kemenhaj kepada Mutiara Sunnah; bila ada datanya, jadikan studi kasus "murah tapi sah".
2. **Linear STO-36 butir 4** ("Bagaimana Kami Membantu", foto asli Nahdi) ditahan sampai pemilik mengirim foto. Setelah itu tutup STO-36.
3. **Data trafik belum terbaca.**
   - **Koreksi 26 Desember:** GA4 yang benar adalah properti "Nahdi Tour" di akun StodioPorject (ID 547361406), `G-GX1CGTPR4T`, menerima data. Properti 539482294 (akun Nahditour) tidak menerima data dalam 48 jam terakhir, jangan dipakai.
   - Lewat Supermetrics semua query kembali kosong. Uji coba Supermetrics berakhir 17 Desember 2026, jadi kemungkinan besar ini batasan akun (Likely, belum pasti).
   - Search Console belum tersambung ke Supermetrics.
   - **Belum dilakukan:** tes Realtime GA4 (buka situs dari HP, lihat apakah kunjungan muncul).
4. **Rencana analisis data** (bisa dikerjakan langsung di sesi lokal lewat Claude in Chrome):
   - Search Console: Kinerja, tab Halaman dan tab Kueri, 3 bulan. Ekspor CSV.
   - GA4: Laporan, Interaksi, Peristiwa, 90 hari. Lihat `wa_click`, `partner_click`, `tool_start`, `tool_complete`, `share_open`, `share`.
   - Tujuan: artikel mana yang mendapat klik Google dan klik WhatsApp, kata kunci yang hampir masuk halaman 1, dan baseline artikel KBIHU (19 Desember) serta Rp29,6 juta (25 Desember) untuk dibandingkan akhir Januari 2027.
   - Ajukan juga URL artikel baru dan dua artikel yang diperbarui ke Search Console (Inspeksi URL, Minta pengindeksan).

## 4b. Perkembangan 26 Desember (sesi lokal)

- Isu 3 selesai. GA4 dan Search Console terbaca dari Chrome akun stodio.
- Tayang: `wa_click` di beranda dan tiga artikel (`wa-track.js`), redirect `www` (`vercel.json`), canonical di empat halaman.
- Diajukan ke Google: artikel Rp29,6 juta, KBIHU, bedah transparansi biaya, dan cara memilih travel.
- Sisa: akhir Januari 2027 bandingkan indeks (awal: 6 terindeks, 37 tidak), klik Google (awal: 13 per 3 bulan), dan `wa_click`. Sembilan URL lama yang 404 sudah diarahkan (PR #23, teruji live). Ide artikel: perbedaan haji khusus dan furoda.

## 5. Pengingat terjadwal (masuk ke sesi cloud, bukan sesi lokal)

- **8 Januari 2027, 09.00 WIB:** cek pengisian kuota cadangan, perubahan RPH, dan tanggal wukuf, lalu perbarui `jadwal-haji-2027-pelunasan-sampai-wukuf/index.html` bila perlu.
- **15 Januari 2027, 09.00 WIB:** cek apakah keputusan menteri untuk acuan umrah Rp29,6 juta sudah terbit (nomor, tanggal, wajib atau acuan, kewajiban lapor dan sanksi). Bila ada, perbarui artikel Rp29,6 juta dan dua artikel biaya lama.

Bila pekerjaan ini dilanjutkan di sesi lokal, pengingat di atas tetap muncul di sesi cloud. Pemilik bisa menjalankan pengecekannya di sesi mana pun.

## 6. Rencana editorial yang disepakati

- Ritme yang disarankan: **2 sampai 3 artikel per minggu**, bukan 3 per hari. Komposisinya 1 berita atau tenggat, 1 panduan evergreen, dan 1 refresh artikel lama.
- Kandidat artikel berikutnya: **Umrah Ramadhan 2027**, dengan sudut hitung mundur dari tanggal berangkat. Batas visa umrah 1448 H 9 Maret 2027, batas masuk Saudi 23 Maret 2027, batas keluar 7 April 2027 (kalender resmi Saudi, High confidence). Awal Ramadhan diperkirakan sekitar 8 Februari 2027, bergantung rukyat. Tautkan ke paket I'tikaf di halaman Layanan.
- Topik ini **tidak sedang trending** sebagai berita. Kekuatannya musiman dan ada tenggat. Pesaing (blog travel umrah) sudah banyak menulis kalender umrah 1448 H, jadi sudutnya harus berbeda.
- Refresh berikutnya: audit 22 artikel lama lain. Cari angka usang, sebutan Kemenag atau SIPATUH, dan em-dash.

## 7. Catatan teknis

- Deploy: Vercel otomatis dari `main`, tanpa build step.
- Uji lokal: `python3 -m http.server 8765`, lalu Playwright di 375px dan 1280px. Pastikan 0 error JS, tidak ada overflow horizontal, gambar hero termuat, dan JSON-LD bisa di-parse.
- Pesan commit tidak boleh memuat identitas model AI.

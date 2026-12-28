// ===== Layanan — kartu paket (data + render) =====
// Ubah data paket di PAKET_DATA di bawah; tampilan kartu mengikuti otomatis.
(() => {

  // ---- Ikon line-style (stroke 1.75, mengikuti ikonografi NDS) ----
  const ICONS = {
    video:     '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    file:      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    gift:      '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    book:      '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    sheep:     '<ellipse cx="10.5" cy="12" rx="6.5" ry="4.5"/><circle cx="17.8" cy="9.2" r="2.4"/><path d="M7 16.5V20"/><path d="M14 16.5V20"/>',
    user:      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
    sparkles:  '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
    hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    wallet:    '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    ticket:    '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
    stamp:     '<path d="M5 22h14"/><path d="M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z"/><path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"/>',
    tent:      '<path d="M3.5 21 14 3"/><path d="M20.5 21 10 3"/><path d="M15.5 21 12 15l-3.5 6"/><path d="M2 21h20"/>',
    building:  '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    utensils:  '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    plane:     '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    bed:       '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
    badge:     '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
    shield:    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    heartPulse:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.49 4.04 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4 .5-2 .5 1h5.27"/>',
    calendar:  '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/>',
    headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5a9 9 0 0 1 18 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    train:     '<rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h.01"/><path d="M16 15h.01"/>',
    bus:       '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
    droplet:   '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  };

  const icon = (name, cls) =>
    '<span class="fasilitas-icon ' + (cls || 'text-primary-700') + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>' +
    '</span>';

  // ---- Data paket ----
  const FASILITAS_BADAL_HAJI = [
    ['video',    'Video Dokumentasi'],
    ['file',     'Sertifikat PDF'],
    ['gift',     'Souvenir Sajadah'],
    ['book',     'Pelaksanaan Sesuai Sunnah'],
    ['sheep',    'Hadyu Domba 1 ekor'],
    ['user',     'Hanya Badal 1 Jiwa'],
    ['sparkles', 'Bisa Titip Doa'],
  ];

  const FASILITAS_BADAL_UMROH = [
    ['video',    'Video Dokumentasi'],
    ['file',     'Sertifikat PDF'],
    ['gift',     'Souvenir Sajadah'],
    ['book',     'Pelaksanaan Sesuai Sunnah'],
    ['user',     'Hanya Badal 1 Jiwa'],
    ['sparkles', 'Bisa Titip Doa'],
  ];

  // Fasilitas paket Umrah reguler — sama untuk semua mitra, kecuali baris hotel.
  const fasilitasUmrah = (hotelLabel) => [
    ['plane',    'Tiket Pesawat PP'],
    ['bed',      hotelLabel],
    ['utensils', 'Makan 3x Sehari'],
    ['stamp',    'Visa & Perlengkapan'],
    ['user',     'Mutawif Berpengalaman'],
    ['book',     'Manasik Gratis'],
  ];

  // ---- Mitra travel partner (logo lockups di assets/mitra) ----
  const MITRA = {
    nahdi:    { nama: 'Nahdi Tour',      logo: 'assets/mark-nahdi-tour.png',        izin: 'Berizin resmi sebagai BPW' },
    elMarwa:  { nama: 'El Marwa',        logo: 'assets/mitra/el-marwa.png',         izin: 'Mitra travel terverifikasi', paketLain: 'https://umrohmustajab.com/?ref=8785' },
    namira:   { nama: 'Namira',          logo: 'assets/mitra/namira.png',           izin: 'Izin Umrah 183 · Haji 693' },
    safir:    { nama: 'Safir Tour',      logo: 'assets/mitra/safir.png',            izin: 'Terpercaya sejak 2009' },
    uhud:     { nama: 'Uhud Tour',       logo: 'assets/mitra/uhud-tour.png',        izin: 'Mitra travel terverifikasi', paketLain: 'https://abuaisyahyap.uhudtour.com/' },
    alAnshar: { nama: 'Al-Anshar',       logo: 'assets/mitra/al-anshar.png',        izin: 'Madani Travel · terverifikasi' },
    mutiara:  { nama: 'Mutiara Sunnah',  logo: 'assets/mitra/mutiara-sunnah.png',   izin: 'Izin PPIU No. U.193 / 2021', paketLain: 'https://mutiarasunnah.co.id/?ref=782' },
    pahala:   { nama: 'Pahala Wisata',   logo: 'assets/mitra/pahala-wisata.png',    izin: 'Hajj & Umroh Services' },
    umi:      { nama: 'Umi Tour & Travel', logo: 'assets/mitra/umi-tour.png',     izin: 'Mitra travel terverifikasi', paketLain: 'https://umi.travel/listings/?ref=4200', paketLainLabel: 'Info Selengkapnya' },
    haramain: { nama: 'HaramainKU',      logo: 'uploads/haramainku-nahditour.jpg',  izin: 'Izin Haji Kemenag No. 308-2002', paketLain: 'https://yap.haramainku.com/' },
    allia:    { nama: 'Allia',           logo: 'assets/mitra/allia.png',            izin: 'Haji & Umrah sesuai Sunnah' },
    sahabat:  { nama: 'Sahabat Haji',    logo: 'assets/mitra/sahabat-haji.png',     izin: 'Penyelenggara: PT Dawood Fatimah Alghonna, izin PIHK 16102200192230014' },
    binDawood:{ nama: 'Bin Dawood Tour and Travel', logo: 'assets/mitra/Bin-Dawood-Travel.png',                       izin: 'Mitra travel terverifikasi' },
    dwins:    { nama: 'Dwins Travel',    logo: 'assets/mitra/dwins-travel.png',     izin: 'Mitra travel terverifikasi' },
    pibTravel:{ nama: 'PIB Travel',      logo: 'assets/mitra/pib-travel.webp',      izin: 'Mitra travel terverifikasi' },
  };

  // ---- Foto Tanah Suci (dipakai sebagai header kartu) ----
  const FOTO = {
    kaabaClock:    'assets/kaaba-masjidil-haram.jpg',
    kaabaClock2:   'uploads/hakam-magdea-fardana-ansie-NZzkVzuEVSc-unsplash.jpg',
    kaabaMinaret:  'uploads/pexels-kazi-ashikuzzaman-430197805-34495333.jpg',
    kaabaMinaret2: 'uploads/pexels-rushdi-fatani-782816372-27608158.jpg',
    madinah:       'assets/wisata-halal.jpg',
    dubai:         'uploads/Dubai-atlantis.jpg',
    turkiye:       'uploads/Turkiye-masjid.jpg',
    arafah:        'uploads/foto-arafah.jpg',
    gunungUhud:    'uploads/gunung-uhud.jpg',
    nightMecca:    'uploads/night-mecca.jpg',
    nightMadinah:  'uploads/night-madinah.jpg',
    itikafMakkah:  'assets/tawaf-masjidil-haram-malam.webp',
    frombehind1:   'uploads/gambar-badal-haji.jpg',
    frombehind2:   'uploads/gambar-badal-umroh.jpg',
    // Preview brosur (crop bagian atas, rasio 4:3) untuk header kartu Haji Khusus.
    brosurBinDawood: 'assets/card-haji-bin-dawood.webp',
    brosurHaramain:  'assets/card-haji-haramainku.webp',
    // Preview brosur (crop bagian atas, rasio 4:3) untuk header kartu Umrah Akhir Tahun.
    brosurUhudAkhirTahun:    'assets/card-umrah-uhud-akhirtahun.webp',
    brosurDwinsAkhirTahun:   'assets/card-umrah-dwins-akhirtahun.webp',
    brosurMsSilver:          'assets/card-umrah-ms-silver.webp',
    brosurMsExecutive:       'assets/card-umrah-ms-executive.webp',
    brosurElMarwaAkhirTahun: 'assets/card-umrah-elmarwa-akhirtahun.webp',
    brosurPibAkhirTahun:     'assets/card-umrah-pib-akhirtahun.webp',
    // Preview flyer dari Linear STO-37/38 (crop 4:3).
    brosurUmiSyawal:          'assets/card-umrah-umi-syawal.webp',
    brosurMsItikafBus2:       'assets/card-umrah-ms-itikaf-bus2.webp',
    brosurMsExecutiveJuni:    'assets/card-umrah-ms-executive-juni.webp',
    brosurMsEasyWalk:         'assets/card-umrah-ms-easywalk.webp',
    brosurHaramainAkhirTahun: 'assets/card-umrah-haramainku-akhirtahun.webp',
  };

  // ---- Brosur PDF/JPG mitra (assets/brosur) — kosongkan jika belum tersedia ----
  const BROSUR = {
    hajiKhususBinDawood:  'assets/brosur/haji-khusus-bin-dawood.png',
    hajiKhususHaramain:   'assets/brosur/flyer-haji-khusus-haramainku.jpeg',
    umrahAkhirTahunUhud:    'assets/brosur/umroh-akhir-tahun-uhud.png',
    umrahSilverMutiara:     'assets/brosur/umroh-silver-akhir-tahun-ms.jpeg',
    umrahExecutiveMutiara:  'assets/brosur/umroh-executive-akhir-tahun-ms.jpeg',
    umrahAkhirTahunDwins:   'assets/brosur/umroh-akhir-tahun-dwins.png',
    umrahAkhirTahunElMarwa: 'assets/brosur/umroh-elmarwa-akhir-tahun.jpg',
    umrahItikafMutiara:     'assets/brosur/umroh-itikaf-mutiarasunnah2027.jpeg',
    umrahItikafElMarwa:     'assets/brosur/umroh-itikaf-elmarwa.jpeg',
    umrahItikafPib:         'assets/brosur/PIB-Travel-Umroh-itikaf-Ramadhan-2027.jpeg',
    umrahTurkiDwins:        'assets/brosur/umroh-turki-dwins.png',
    umrahKonsorsiumPIB:     'assets/brosur/flyer-umroh-konsorsium.jpeg',
    umrahDubaiDwins:        'assets/brosur/umroh-dubai-dwins.png',
    badalHaji:              'assets/brosur/badal-haji-nahdi-tour.png',
    badalUmroh:             'assets/brosur/badal-umroh-nahdi-tour.png',
  };

  const PAKET_DATA = {
    badal: [
      {
        id: 'badal-1', judul: 'Badal Haji', foto: FOTO.frombehind1,
        fasilitas: FASILITAS_BADAL_HAJI,
        mitra: MITRA.nahdi, harga: 'Rp37,5 juta', download: BROSUR.badalHaji,
      },
      {
        id: 'badal-2', judul: 'Badal Umroh', foto: FOTO.frombehind2,
        fasilitas: FASILITAS_BADAL_UMROH,
        mitra: MITRA.nahdi, harga: 'Rp3,5 juta', download: BROSUR.badalUmroh,
      },
    ],
    reguler: [
      {
        id: 'reguler-1', judul: 'Umrah Akhir Tahun', foto: FOTO.brosurUhudAkhirTahun,
        fasilitas: [
          ['hourglass', 'Durasi 9 Hari'],
          ['calendar',  'Keberangkatan: 21 Desember 2026'],
          ['calendar',  'Kepulangan: 28 Desember 2026'],
          ['plane',     'Maskapai Garuda Indonesia'],
          ['train',     'Transportasi Kereta Ekonomi'],
          ['sparkles',  'City Tour Plus Thaif (Telefric)'],
        ],
        extra: {
          hotel: [['Makkah', 'Anjum'], ['Madinah', 'Dar Al Eiman Al Haram']],
          hargaTitle: 'Harga Uhud Tour Pusat',
          harga: [
            ['Quad',   'Rp 65.500.000'],
            ['Triple', 'Rp 69.750.000'],
            ['Double', 'Rp 78.200.000'],
            ['Anak (opsional)',   'Rp 41.950.000'],
            ['Infant (opsional)', 'Rp 19.000.000'],
          ],
          benefitsTitle: 'Info Penerbangan',
          benefits: [
            'Keberangkatan: GA 968 · 21 Des · CGK–MED · 09.15–15.05',
            'Kepulangan: GA 981 · 16 Des · JED–CGK · 19.40–09.25+1',
          ],
        },
        mitra: MITRA.uhud, harga: 'Rp65,5 juta', download: BROSUR.umrahAkhirTahunUhud,
      },
      {
        id: 'reguler-2', judul: 'Umrah Akhir Tahun', foto: FOTO.brosurDwinsAkhirTahun,
        fasilitas: fasilitasUmrah('Royal Majestik (Makkah) & Deyar Al Eiman (Madinah)'),
        mitra: { ...MITRA.dwins, nama: 'Dwins Travel (Paket Reguler)' }, harga: 'Rp29,5 juta', download: BROSUR.umrahAkhirTahunDwins,
      },
      {
        id: 'reguler-3', judul: 'Umrah Silver Akhir Tahun', foto: FOTO.brosurMsSilver,
        fasilitas: [
          ['calendar',  'Keberangkatan: 28 Desember 2026'],
          ['plane',     'Maskapai Garuda Indonesia (JED–JED)'],
          ['hourglass', 'Program Umroh 9 Hari'],
          ['file',      'Izin PIHK Kemenag No. 91201141815930003'],
          ['utensils',  'Makan 3x Sehari'],
          ['stamp',     'Visa & Perlengkapan'],
          ['user',      'Mutawif Berpengalaman'],
          ['book',      'Manasik Gratis'],
        ],
        extra: {
          hotel: [['Makkah', 'Prestige Ajyad'], ['Madinah', 'Deyar Aleiman']],
          hargaTitle: 'Harga Paket',
          harga: [
            ['Quad',   'Rp 39.500.000'],
            ['Triple', 'Rp 41.800.000'],
            ['Double', 'Rp 46.000.000'],
          ],
          pembimbingTitle: 'Pembimbing Jamaah',
          pembimbing: [
            'Ustadz Sulaiman Abu Syeikha, Lc., M.Pd., MA.',
            'Ustadz Wahab Rajasam, M.Pd.',
          ],
        },
        mitra: MITRA.mutiara, harga: 'Rp39,5 juta', download: BROSUR.umrahSilverMutiara,
      },
      {
        id: 'reguler-3e', judul: 'Umrah Executive Akhir Tahun', foto: FOTO.brosurMsExecutive,
        fasilitas: [
          ['calendar',  'Keberangkatan: 22 Desember 2026'],
          ['plane',     'Maskapai Garuda Indonesia (MED–JED)'],
          ['hourglass', 'Program Umroh 9 Hari'],
          ['file',      'Izin PIHK Kemenag No. 91201141815930003'],
          ['utensils',  'Makan 3x Sehari'],
          ['stamp',     'Visa & Perlengkapan'],
          ['user',      'Mutawif Berpengalaman'],
          ['book',      'Manasik Gratis'],
        ],
        extra: {
          hotel: [['Makkah', 'Movenpick Hajar'], ['Madinah', 'Deyar Aleiman']],
          hargaTitle: 'Harga Paket',
          harga: [
            ['Quad',   'Rp 43.300.000'],
            ['Triple', 'Rp 46.000.000'],
            ['Double', 'Rp 52.000.000'],
          ],
          pembimbingTitle: 'Pembimbing Jamaah',
          pembimbing: [
            'Ustadz Novtriadi, Lc., M.Pd.',
          ],
        },
        mitra: MITRA.mutiara, harga: 'Rp43,3 juta', download: BROSUR.umrahExecutiveMutiara,
      },
      {
        id: 'reguler-3m', judul: 'Umrah Akhir Tahun', foto: FOTO.brosurElMarwaAkhirTahun,
        fasilitas: [
          ['hourglass', 'Program Umroh 9 Hari'],
          ['plane',     'Tiket Pesawat Internasional Garuda Indonesia'],
          ['ticket',    'Tiket Confirmed'],
          ['bed',       'Hotel Madinah & Makkah'],
          ['bus',       'Bus Full AC'],
          ['stamp',     'Visa Umroh'],
          ['train',     'Tiket Kereta Cepat'],
          ['sparkles',  'VIP Lounge Soekarno-Hatta'],
          ['utensils',  'Snack Box, Nasi Arab & Al Baik'],
          ['droplet',   'Air Zamzam 5 Liter'],
          ['book',      'Ziarah (jika diizinkan)'],
        ],
        extra: {
          tiersTitle: 'Pilihan Paket & Harga',
          tiers: [
            {
              nama: 'Silver',
              hotel: [
                ['Makkah', 'Maysan Al Mashaer (Bintang 4)'],
                ['Madinah', 'Emaar Elite Al Madina (Bintang 4)'],
              ],
              harga: [
                ['Quad', 'Rp 42.500.000'],
                ['Triple', 'Rp 44.800.000'],
                ['Double', 'Rp 49.300.000'],
                ['Anak (khusus Silver)', 'Rp 33.500.000'],
                ['Bayi / Infant (tanpa kasur)', 'Rp 22.000.000'],
              ],
            },
            {
              nama: 'Gold',
              hotel: [
                ['Makkah', 'Pullman Zamzam (Bintang 5)'],
                ['Madinah', 'Worth Peninsula Madinah (Bintang 5)'],
              ],
              harga: [
                ['Quad', 'Rp 48.800.000'],
                ['Triple', 'Rp 51.900.000'],
                ['Double', 'Rp 58.800.000'],
              ],
            },
          ],
          pembimbingTitle: 'Pembimbing Jamaah',
          pembimbing: ['Ustadz Ahlussunnah'],
        },
        mitra: MITRA.elMarwa, harga: 'Rp42,5 juta', download: BROSUR.umrahAkhirTahunElMarwa,
      },
      {
        id: 'reguler-haramain-akhirtahun', judul: 'Series Umroh Akhir Tahun 2026 (Fix Schedule)', foto: FOTO.brosurHaramainAkhirTahun,
        fasilitas: [
          ['plane',     'Saudia Airlines (Direct Flight) dari Jakarta'],
          ['hourglass', 'Pilihan durasi 9 Hari dan 12 Hari'],
          ['calendar',  'Pilihan Keberangkatan: 21, 24, dan 28 Desember 2026'],
          ['wallet',    'Mulai dari Rp34,9 juta sampai Rp54,9 juta (All In, Tipe Quad)'],
          ['bed',       'Hotel Makkah: Waha Ajyad (★3) / Sofwah Tower 1 (★5) atau setara'],
          ['bed',       'Hotel Madinah: Durrat Al Eiman (★3) / Al Aqeeq (★5) atau setara'],
          ['building',  'Hotel dekat, 3 sampai 7 menit jalan kaki'],
          ['user',      'Bimbingan Ustadz berpengalaman'],
          ['train',     'Opsi Kereta Cepat & Tour Thaif (khusus paket pilihan)'],
          ['sparkles',  'Free Tahallul Halq & Al Baik Chicken'],
        ],
        extra: {
          hargaTitle: 'Jadwal & Harga (Quad, All In)',
          harga: [
            ['21 Des · Umroh Spesial 9 Hari (★3)',     'Rp 34.900.000'],
            ['21 Des · Umroh Syukur 9 Hari (★5)',      'Rp 48.900.000'],
            ['24 Des · Umroh Istiqomah 12 Hari (★3)',  'Rp 37.900.000'],
            ['24 Des · Umroh Syukur 12 Hari (★5)',     'Rp 54.900.000'],
            ['28 Des · Umroh Spesial 9 Hari (★3)',     'Rp 34.900.000'],
          ],
        },
        mitra: MITRA.haramain, harga: 'Rp34,9 juta',
      },
      {
        id: 'reguler-5', judul: 'Umrah Plus Turki Cappadocia', foto: FOTO.turkiye,
        fasilitas: fasilitasUmrah('Royal Majestik (Makkah) & Deyar Al Eiman (Madinah)'),
        mitra: MITRA.dwins, harga: 'Rp38,9 juta', download: BROSUR.umrahTurkiDwins,
      },
      {
        id: 'reguler-7', judul: 'Paket Umroh Itikaf Ramadhan', foto: FOTO.itikafMakkah,
        fasilitas: [
          ['calendar',  'Berangkat Februari 2027 — Pulang Awal Syawal'],
          ['hourglass', "Program Umroh 17 Hari (I'tikaf Ramadhan)"],
          ['user',      'Dibimbing langsung Ustadz Luthfi Abdul Jabbar, Lc. (Direktur & Owner PIB Travel)'],
          ['plane',     'HANYA Maskapai Direct (Garuda / Saudia)'],
          ['bed',       'Hotel dekat Masjidil Haram & Masjid Nabawi'],
          ['sparkles',  'Fasilitas nyaman — jamaah lebih fokus ibadah'],
        ],
        extra: {
          hotel: [['Makkah', 'Dekat Masjidil Haram (bervariatif)'], ['Madinah', 'Dekat Masjid Nabawi (bervariatif)']],
          hargaTitle: 'Harga Paket',
          harga: [
            ['Mulai dari (hotel bervariatif)', 'Rp 40.500.000'],
          ],
          benefitsTitle: "Keunggulan I'tikaf Ramadhan",
          benefits: [
            'Program 17 hari penuh — berangkat Februari, pulang awal Syawal',
            'HANYA maskapai direct (Garuda / Saudia)',
            'Hotel dekat Masjidil Haram & Masjid Nabawi',
            'Fasilitas nyaman agar jamaah lebih fokus ibadah',
          ],
          pembimbingTitle: 'Pembimbing Jamaah',
          pembimbing: ['Ustadz Luthfi Abdul Jabbar, Lc. (Direktur & Owner PIB Travel)'],
        },
        mitra: MITRA.pibTravel, harga: 'Rp40,5 juta', download: BROSUR.umrahItikafPib,
      },
      {
        id: 'reguler-6', judul: "Umrah I'tikaf Ramadhan", foto: FOTO.brosurMsItikafBus2,
        fasilitas: [
          ['calendar',  'Estimasi Keberangkatan: 28 Feb 2027'],
          ['ticket',    'Sisa Seat: 25 pax'],
          ['wallet',    'Harga Mulai: Rp41.200.000 /pax'],
          ['wallet',    'DP Hanya Rp5.000.000 /pax'],
          ['hourglass', 'Program Umroh 17 Hari'],
          ['plane',     'Garuda Indonesia (JED–MED), Ticket Confirmed'],
          ['bus',       'Rombongan Bus 2'],
          ['utensils',  'Free Makan Sahur'],
          ['sparkles',  'Free Tahalul, Tas Serut & Sajadah'],
          ['gift',      'Diskon Rp500 ribu sampai full seat'],
          ['train',     'Kereta Cepat opsional (+Rp1,3 juta)'],
        ],
        extra: {
          hotel: [['Makkah', 'Wahat Ajyad (Bintang 3)'], ['Madinah', 'Mukhtara Golden (Bintang 3)']],
          hargaTitle: 'Harga Paket',
          harga: [
            ['Sharing (1 kamar 8 orang)', 'Rp 41.200.000'],
            ['Quad (1 kamar 4 orang)',    'Rp 49.200.000'],
            ['Triple (1 kamar 3 orang)',  'Rp 55.500.000'],
            ['Double (1 kamar 2 orang)',  'Rp 68.000.000'],
          ],
          benefitsTitle: "Keunggulan I'tikaf",
          benefits: [
            "Lokasi I'tikaf di Mezzanine (Area Perluasan Masjidil Haram)",
            "Kajian I'tikaf ba'da Ashar (Makkah) via Zoom",
            "Kajian ba'da Subuh (Madinah) di pelataran masjid",
            'Harga belum termasuk perlengkapan',
          ],
          pembimbingTitle: 'Ustadz Pembimbing',
          pembimbing: ['Dr. Imron Rosyid, BA., M.Ag.'],
        },
        mitra: MITRA.mutiara, harga: 'Rp41,2 juta',
      },
      {
        id: 'reguler-umi-syawal', judul: 'Umroh Syawal Marwa Plus Thaif', foto: FOTO.brosurUmiSyawal,
        fasilitas: [
          ['calendar',  'Estimasi Keberangkatan: 16 Mar 2027'],
          ['ticket',    'Sisa Seat: 40 pax'],
          ['wallet',    'Harga Mulai: Rp41.900.000 /pax'],
          ['wallet',    'DP Hanya Rp5.000.000 /pax'],
          ['hourglass', 'Program Umroh 9 Hari'],
          ['plane',     'Saudia / Qatar / Emirates (JED–MED)'],
          ['train',     'Free Kereta Cepat'],
          ['sparkles',  'Free Cable Car Thaif'],
          ['utensils',  'Free AlBaik & Al Romansiah'],
        ],
        mitra: MITRA.umi, harga: 'Rp41,9 juta',
      },
      {
        id: 'reguler-6m', judul: "Umrah I'tikaf Madinah", foto: FOTO.nightMadinah,
        fasilitas: [
          ['calendar',  'Keberangkatan: 1 Maret 2027'],
          ['hourglass', 'Program Umroh 12 Hari'],
          ['plane',     'Tiket Pesawat Internasional'],
          ['bed',       'Hotel Madinah & Makkah'],
          ['utensils',  'Makan (Iftar & Sahur)'],
          ['bus',       'Bus Full AC'],
          ['stamp',     'Visa Umroh'],
        ],
        extra: {
          hotel: [['Makkah', 'Aziziyah Hotel (setaraf)'], ['Madinah', 'Triple One / Qasr Golden Tulip (setaraf)']],
          hargaTitle: 'Harga Paket',
          harga: [
            ['Quad (ber-4)',   'Rp 35.300.000'],
            ['Triple (ber-3)', 'Rp 37.000.000'],
            ['Double (ber-2)', 'Rp 40.500.000'],
          ],
          pembimbingTitle: 'Pembimbing Jamaah',
          pembimbing: ['Ustadz Shubron Jamil, Lc.'],
        },
        mitra: MITRA.elMarwa, harga: 'Rp35,3 juta', download: BROSUR.umrahItikafElMarwa,
      },
      {
        id: 'reguler-ms-executive-juni', judul: 'Umrah Executive Juni 2027', foto: FOTO.brosurMsExecutiveJuni,
        fasilitas: [
          ['calendar',  'Estimasi Keberangkatan: 21 Jun 2027'],
          ['ticket',    'Sisa Seat: 40 pax'],
          ['wallet',    'Harga Mulai: Rp35.900.000 /pax'],
          ['wallet',    'DP Hanya Rp5.000.000 /pax'],
          ['hourglass', 'Program Umroh 9 Hari'],
          ['plane',     'Saudia Airlines (JED–JED), Ticket Confirmed'],
          ['train',     'Include Kereta Cepat'],
          ['sparkles',  'Free Ayam Al-Baik, Museum Al-Wahyu, Bakso Madinah & Tumbler'],
          ['gift',      'Diskon Rp500 ribu untuk 10 pendaftar pertama'],
        ],
        extra: {
          hotel: [['Makkah', 'Safwa Tower 1 (Bintang 5)'], ['Madinah', 'Kayyan International']],
          hargaTitle: 'Harga Paket',
          harga: [
            ['Quad (1 kamar 4 orang)',   'Rp 35.900.000'],
            ['Triple (1 kamar 3 orang)', 'Rp 37.700.000'],
            ['Double (1 kamar 2 orang)', 'Rp 40.900.000'],
          ],
          benefitsTitle: 'Keunggulan Program',
          benefits: [
            'Harga sudah termasuk perlengkapan minimalis (sarung koper, syal, buku & manasik)',
            'Dauroh: Young Muslim, Great Future',
            'Optional Tour Thaif (+Rp800 ribu)',
          ],
          pembimbingTitle: 'Ustadz Pembimbing',
          pembimbing: ['Ust. Novtriadi, Lc., M.Pd.'],
        },
        mitra: MITRA.mutiara, harga: 'Rp35,9 juta',
      },
      {
        id: 'reguler-ms-easywalk', judul: 'Umrah Easy Walk Juni 2027', foto: FOTO.brosurMsEasyWalk,
        fasilitas: [
          ['calendar',  'Estimasi Keberangkatan: 27 Jun 2027'],
          ['ticket',    'Sisa Seat: 41 pax'],
          ['wallet',    'Harga Mulai: Rp27.500.000 /pax'],
          ['wallet',    'DP Hanya Rp3.000.000 /pax'],
          ['hourglass', 'Program Umroh 9 Hari'],
          ['plane',     'Oman Air (JED–JED), Ticket Confirmed'],
          ['sparkles',  'Free Ayam Al-Baik, Museum Al-Wahyu, Kuliner Arab & Tumbler'],
          ['gift',      'Diskon Rp500 ribu untuk 10 pendaftar pertama'],
        ],
        extra: {
          hotel: [['Makkah', 'Waha Ajyad (Bintang 3)'], ['Madinah', 'Kayyan International (Bintang 3)']],
          hargaTitle: 'Harga Paket',
          harga: [
            ['Quad (1 kamar 4 orang)',   'Rp 27.500.000'],
            ['Triple (1 kamar 3 orang)', 'Rp 28.500.000'],
            ['Double (1 kamar 2 orang)', 'Rp 30.500.000'],
          ],
          benefitsTitle: 'Keunggulan Program',
          benefits: [
            'Harga sudah termasuk perlengkapan minimalis (sarung koper, syal, buku & manasik)',
            'Dauroh: Rahasia Hidup Bahagia',
            'Optional Tour Thaif (+Rp800 ribu) & Kereta Cepat (+Rp1,3 juta)',
          ],
          pembimbingTitle: 'Ustadz Pembimbing',
          pembimbing: ['Ust. Sulaiman Abu Syeikha, Lc., M.Pd.'],
        },
        mitra: MITRA.mutiara, harga: 'Rp27,5 juta',
      },
    ],
    khusus: [
      {
        id: 'khusus-1', judul: 'Haji Khusus', foto: FOTO.kaabaClock,
        fasilitas: [
          ['hourglass',  'Estimasi Berangkat Pendaftar Baru 5-7 Tahun'],
          ['ticket',     'Langsung Dapat No. Porsi'],
          ['wallet',     'Total Biaya Pelunasan Ditetapkan di Tahun Keberangkatan'],
          ['user',       'Pendampingan sejak pindah PIN, manasik, keberangkatan hingga pulang'],
          ['tent',       'Tarwiyah & Nafar Tsani'],
          ['building',   'Maktab VIP'],
          ['sheep',      'Hadyu Tamattu'],
          ['heartPulse', 'MCU & Perlengkapan Jamaah'],
          ['bed',        'Hotel Bintang 5 di Makkah & Madinah'],
        ],
        extra: {
          pindahPin: 'Bagi Anda yang telah memiliki nomor porsi Haji Khusus dan berencana pindah travel, kami siap membantu seluruh proses administrasinya hingga selesai.',
          penalti: 'Biaya penalti pindah PIN hingga <strong>USD 500/jamaah</strong> dari travel sebelumnya kami tanggung. <a href="haji-khusus.html#syarat-pindah-pin" class="underline underline-offset-2 font-semibold">Lihat syaratnya</a>',
          hargaTitle: 'Harga Haji Khusus 2027',
          pembimbingTitle: 'Dibimbing Ustadz Ahlus Sunnah',
          harga: [
            ['Silver', 'USD 12.950', 'Quad'],
            ['Gold',   'USD 14.250', 'Quad'],
          ],
          pembimbing: [
            ['2025', 'Ustadz Dr. Abdullah Roy, M.A.'],
            ['2026', 'Ustadz Kholid Syamhudi, Lc. & Ustadz Dr. Zaenal Abidin, Lc., M.M.'],
            ['2027', 'Ustadz Abu Haidar As Sundawy'],
          ],
        },
        mitra: MITRA.sahabat, harga: '$ 4.000', hargaLabel: 'DP per Orang', detail: 'haji-khusus.html',
        catatan: 'Pendaftar baru: estimasi berangkat <strong>5-7 tahun</strong>.',
      },
      {
        id: 'khusus-2', judul: 'Haji Khusus', foto: FOTO.brosurBinDawood,
        fasilitas: [
          ['plane',      'Penerbangan Langsung dari Jakarta'],
          ['train',      'Kereta Cepat Haramain Express'],
          ['badge',      'Kuota Resmi Pemerintah RI'],
          ['bed',        'Hotel Berbintang Dekat Masjidil Haram & Masjid Nabawi'],
          ['tent',       'Maktab A (± 300m dari Jamarat)'],
          ['bus',        'Transportasi Nyaman & Eksklusif'],
          ['user',       'Bimbingan Ustadz & Mutawif Berpengalaman'],
          ['book',       'Kajian Ilmu yang Bermanfaat'],
          ['sparkles',   'Napak Tilas Sejarah Nabi'],
          ['badge',      'Tersedia Upgrade Seat Business Class (selama tersedia)'],
        ],
        extra: {
          pembimbingTitle: 'Pembimbing Jamaah',
          pembimbing: ['Ustadz Syafiq Riza Basalamah'],
        },
        mitra: MITRA.binDawood, harga: '$ 19.750', hargaLabel: 'Harga Mulai (USD)', download: BROSUR.hajiKhususBinDawood,
      },
      {
        id: 'khusus-3', judul: 'Haji Khusus — Bisa Dicicil', foto: FOTO.brosurHaramain,
        fasilitas: [
          ['plane',      'Saudia Airlines (Direct Flight)'],
          ['sparkles',   'VIP Lounge Keberangkatan'],
          ['stamp',      'Visa Haji Resmi Saudi'],
          ['tent',       'Tenda Maktab VIP'],
          ['bed',        'Hotel Bintang 5 Makkah & Madinah + Transit Makkah'],
          ['train',      'Kereta Cepat (1 Trip)'],
          ['sheep',      'Hadyu 1 Ekor Domba'],
          ['headphones', 'Audio Receiver & Perlengkapan'],
          ['book',       'Manasik Haji Terstruktur'],
        ],
        extra: {
          benefitsTitle: 'Keunggulan Program Cicilan Syariah',
          benefits: [
            'Setoran awal hanya $1.000 USD',
            'Porsi Haji Khusus resmi langsung didapat',
            'Angsuran tetap dalam rupiah mulai 1,7 jutaan/bulan',
            'Nilai angsuran dikunci sampai lunas',
            'Uang muka tetap utuh menjadi voucher diskon $1.000 USD untuk pelunasan paket Haji Khusus HaramainKU',
            'Maskapai & hotel premium',
            'Rangkaian ibadah sesuai tuntunan Nabi ﷺ',
            'Bimbingan ibadah intensif & Pesantren Haji',
          ],
        },
        mitra: MITRA.haramain, harga: 'Rp1,7 juta', hargaLabel: 'Angsuran per Bulan mulai', download: BROSUR.hajiKhususHaramain,
      },
    ],
  };

  // ---- Render ----
  const fasilitasItem = ([ic, label]) =>
    '<li class="flex items-start gap-2.5">' + icon(ic) +
      '<span class="text-sm text-slate700 leading-snug">' + label + '</span>' +
    '</li>';

  // Blok konten tambahan (opsional) untuk paket dengan detail lebih kaya.
  // Section yang di-render mengikuti field yang tersedia di objek `extra`:
  //   pindahPin/penalti · hotel[[kota,nama]] · harga[[label,price,room?]] ·
  //   pembimbing[string | [tahun,nama]]. Judul harga/pembimbing bisa diatur
  //   lewat hargaTitle / pembimbingTitle.
  const paketExtraHTML = (x) => {
    if (!x) return '';
    const section = (title, body) =>
      `<div class="mt-4 pt-4 border-t border-slate200">
        <p class="font-display font-bold text-[15px] text-primary-900">${title}</p>${body}
      </div>`;
    const shieldIcon = `<span class="fasilitas-icon text-primary-600 shrink-0" style="margin-top:0;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.shield}</svg></span>`;
    let out = '';

    // Layanan pindah PIN + callout penalti (Haji Khusus Sahabat)
    if (x.pindahPin) {
      out += section('Khusus Pindah PIN / Porsi',
        `<p class="mt-2 text-[13px] text-slate600 leading-relaxed">${x.pindahPin}</p>` +
        (x.penalti ? `<div class="mt-3 flex items-start gap-2.5 rounded-lg bg-primary-50 border border-primary-100 px-3.5 py-3">${shieldIcon}<p class="text-[13px] text-primary-900 leading-snug">${x.penalti}</p></div>` : ''));
    }

    // Hotel (Makkah / Madinah)
    if (x.hotel && x.hotel.length) {
      const rows = x.hotel.map(([kota, nama]) =>
        `<li class="flex items-start gap-2.5">${icon('bed')}<span class="text-sm text-slate700 leading-snug"><span class="text-slate500">${kota}:</span> <span class="font-semibold text-primary-900">${nama}</span></span></li>`).join('');
      out += section('Hotel', `<ul class="mt-3 flex flex-col gap-2.5">${rows}</ul>`);
    }

    // Harga — baris bertingkat (tier/tipe kamar). Baris "Gold" diberi aksen emas.
    if (x.harga && x.harga.length) {
      const rows = x.harga.map(([label, price, room]) => {
        const gold = /gold/i.test(label);
        return `<div class="flex items-center justify-between rounded-lg border ${gold ? 'border-accent-200 bg-accent-50' : 'border-slate200'} px-3.5 py-2.5">
          <span class="text-sm font-bold ${gold ? 'text-accent-600' : 'text-slate700'}">${label}</span>
          <span class="font-display font-extrabold text-[15px] text-primary-900 whitespace-nowrap">${price}${room ? `<span class="text-[12px] font-medium text-slate500"> / ${room}</span>` : ''}</span>
        </div>`;
      }).join('');
      out += section(x.hargaTitle || 'Harga', `<div class="mt-3 flex flex-col gap-2">${rows}</div>`);
    }

    // Tiers — pilihan paket bertingkat (mis. Silver/Gold), tiap tier punya
    // hotel & daftar harga sendiri. Tier "Gold" diberi aksen emas.
    if (x.tiers && x.tiers.length) {
      const blocks = x.tiers.map((t) => {
        const gold = /gold/i.test(t.nama);
        const badge = `<span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${gold ? 'bg-accent-50 text-accent-600 border border-accent-200' : 'bg-slate100 text-slate600 border border-slate200'}">${t.nama}</span>`;
        const hotelRows = (t.hotel || []).map(([kota, nama]) =>
          `<li class="flex items-start gap-2.5">${icon('bed')}<span class="text-[13px] text-slate700 leading-snug"><span class="text-slate500">${kota}:</span> <span class="font-semibold text-primary-900">${nama}</span></span></li>`).join('');
        const hargaRows = (t.harga || []).map(([label, price]) =>
          `<div class="flex items-center justify-between rounded-lg border border-slate200 px-3.5 py-2.5"><span class="text-sm font-semibold text-slate700">${label}</span><span class="font-display font-extrabold text-[15px] text-primary-900 whitespace-nowrap">${price}</span></div>`).join('');
        return `<div class="mt-4 first:mt-3">
          <div class="flex items-center gap-2.5">${badge}<span class="h-px flex-1 bg-slate200"></span></div>
          ${hotelRows ? `<ul class="mt-3 flex flex-col gap-2">${hotelRows}</ul>` : ''}
          ${hargaRows ? `<div class="mt-3 flex flex-col gap-2">${hargaRows}</div>` : ''}
        </div>`;
      }).join('');
      out += section(x.tiersTitle || 'Pilihan Paket & Harga', blocks);
    }

    // Benefits — daftar keunggulan/program (checklist ikon badge).
    if (x.benefits && x.benefits.length) {
      const rows = x.benefits.map((b) =>
        `<li class="flex items-start gap-2.5">${icon('badge', 'text-primary-600')}<span class="text-[13px] text-slate700 leading-snug">${b}</span></li>`).join('');
      out += section(x.benefitsTitle || 'Keunggulan Program', `<ul class="mt-3 flex flex-col gap-2.5">${rows}</ul>`);
    }

    // Pembimbing — string biasa, atau [tahun, nama] dengan badge tahun.
    if (x.pembimbing && x.pembimbing.length) {
      const rows = x.pembimbing.map((p) => Array.isArray(p)
        ? `<li class="flex items-start gap-2.5"><span class="shrink-0 mt-0.5 inline-flex items-center justify-center min-w-[40px] h-5 px-1.5 rounded-full bg-primary-50 text-primary-700 text-[11px] font-bold tabular-nums">${p[0]}</span><span class="text-[13px] text-slate700 leading-snug">${p[1]}</span></li>`
        : `<li class="flex items-start gap-2.5">${icon('user')}<span class="text-[13px] text-slate700 leading-snug">${p}</span></li>`).join('');
      out += section(x.pembimbingTitle || 'Pembimbing Jamaah', `<ul class="mt-3 flex flex-col gap-2.5">${rows}</ul>`);
    }

    return out;
  };

  // Tombol kedua kartu: untuk mitra yang punya halaman paket sendiri (El Marwa, Mutiara Sunnah,
  // Uhud Tour, HaramainKU) tampilkan "Paket lainnya dari travel ini"; selain itu link download
  // brosur (jika file tersedia) atau keterangan "Coming Soon".
  const brosurHTML = (p) => {
    // Paket yang punya halaman detail sendiri (Haji Khusus Sahabat Haji).
    if (p.detail) {
      return '<a href="' + p.detail + '" class="btn-outline inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold">Harga, Syarat & Penyelenggara</a>';
    }
    if (p.mitra && p.mitra.paketLain) {
      return '<a href="' + p.mitra.paketLain + '" target="_blank" rel="noopener" data-partner="' + p.mitra.nama + '" data-paket-id="' + p.id + '" data-paket="' + p.judul + '" class="btn-outline inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold">' + (p.mitra.paketLainLabel || 'Paket lainnya dari travel ini') + '</a>';
    }
    if (p.download) {
      return '<a href="' + p.download + '" download class="btn-outline inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold">Download Brosur</a>';
    }
    return '<span class="btn-outline inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold" aria-disabled="true" title="Brosur belum tersedia">Brosur Segera Hadir</span>';
  };

  const waKonsultasiHref = (judul) => {
    const namaPaket = judul.replace(/^Paket\s+/i, '');
    return 'https://wa.me/6281314542357?text=' + encodeURIComponent('Assalamualaikum Pak Yap - Nahdi Tour, saya ingin konsultasi paket ' + namaPaket + '.');
  };

  const cardHTML = (p, key) => {
    const satuan = '';
    return `
    <article class="paket-card" data-paket-id="${p.id}" data-paket-judul="${p.judul}" data-partner="${p.mitra.nama}" tabindex="0" aria-label="${p.judul} — arahkan kursor untuk lihat fasilitas">
      <div class="paket-card-inner">
        <image-slot id="paket-${p.id}" style="width:100%;aspect-ratio:4/3;" shape="rect" fit="cover" ${p.foto ? `src="${p.foto}"` : ''} placeholder="Foto paket"></image-slot>
        <div class="p-6 flex flex-col flex-1">
          <h3 class="font-display font-bold text-xl leading-snug text-primary-900">${p.judul}</h3>

          <div class="mt-4 flex items-center gap-3">
            <span class="shrink-0 w-12 h-12 rounded-full bg-white border border-slate200 flex items-center justify-center overflow-hidden p-1.5">
              ${p.mitra.logo ? `<img src="${p.mitra.logo}" alt="${p.mitra.nama}" class="max-w-full max-h-full object-contain" />` : `<span class="font-display font-bold text-sm text-primary-700">${p.mitra.nama.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}</span>`}
            </span>
            <span class="min-w-0">
              <span class="block text-[15px] font-semibold text-primary-900 leading-tight truncate">${p.mitra.nama}</span>
              <span class="mt-1 flex items-center gap-1.5 text-[12px] text-slate500 leading-snug">
                <span class="fasilitas-icon text-primary-600 shrink-0" style="width:14px;height:14px;margin-top:0;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px;" aria-hidden="true">${ICONS.badge}</svg></span>
                ${p.mitra.izin}
              </span>
            </span>
          </div>

          <div class="mt-5 pt-5 border-t border-slate200">
            <span class="block text-sm text-slate500">${p.hargaLabel || 'Per Orang Mulai dari'}</span>
            <span class="block font-display font-extrabold text-2xl text-primary-900 whitespace-nowrap">${p.harga}${satuan}</span>
            ${p.catatan ? `<span class="mt-2 block text-sm text-slate700 leading-snug">${p.catatan}</span>` : ''}
          </div>
        </div>
      </div>

      <div class="paket-pop">
        <div class="paket-fasilitas">
          <p class="font-display font-bold text-lg text-primary-900">Fasilitas &amp; Layanan</p>
          <ul class="mt-4 flex flex-col gap-3">
            ${p.fasilitas.map(fasilitasItem).join('')}
          </ul>
          ${paketExtraHTML(p.extra)}
        </div>
        <button type="button" class="paket-toggle" aria-expanded="false">
          <span>Lihat fasilitas &amp; layanan</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="paket-actions mt-5 pt-5 border-t border-slate200 flex flex-col gap-2.5">
          <a href="${waKonsultasiHref(p.judul)}" target="_blank" rel="noopener noreferrer" class="btn-primary inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold">Konsultasi Sekarang</a>
          ${brosurHTML(p)}
        </div>
      </div>
    </article>`;
  };

  const skeletonHTML = () => `
    <div class="skeleton-card" aria-hidden="true">
      <div class="skel skel-img"></div>
      <div class="p-6 flex flex-col flex-1">
        <div class="skel" style="height:20px;width:90%;"></div>
        <div class="skel" style="height:20px;width:65%;margin-top:10px;"></div>
        <div class="mt-4 flex items-center gap-3">
          <div class="skel" style="width:48px;height:48px;border-radius:9999px;flex-shrink:0;"></div>
          <div style="flex:1;">
            <div class="skel" style="height:14px;width:70%;"></div>
            <div class="skel" style="height:11px;width:50%;margin-top:8px;"></div>
          </div>
        </div>
        <div class="mt-5 pt-5 border-t border-slate200">
          <div class="skel" style="height:12px;width:45%;"></div>
          <div class="skel" style="height:24px;width:55%;margin-top:10px;"></div>
        </div>
      </div>
    </div>`;

  // 1) Tampilkan skeleton segera (1 per kartu) supaya layout tidak melompat.
  Object.entries(PAKET_DATA).forEach(([key, list]) => {
    const grid = document.querySelector('[data-paket-grid="' + key + '"]');
    if (grid) grid.innerHTML = list.map(skeletonHTML).join('');
  });

  // Flip the popover to the left side when the card sits near the viewport's right edge.
  const positionPop = (card) => {
    const pop = card.querySelector('.paket-pop');
    if (!pop) return;
    pop.classList.remove('flip');
    if (window.innerWidth < 768) return; // mobile: panel is stacked inline
    const rect = card.getBoundingClientRect();
    if (rect.right + 16 + 340 > window.innerWidth - 8) pop.classList.add('flip');
  };

  // 2) Ganti dengan kartu asli setelah "loading" selesai.
  const renderReal = () => {
    Object.entries(PAKET_DATA).forEach(([key, list]) => {
      const grid = document.querySelector('[data-paket-grid="' + key + '"]');
      if (grid) grid.innerHTML = list.map((p) => cardHTML(p, key)).join('');
    });
    document.querySelectorAll('.paket-card').forEach((card) => {
      card.addEventListener('mouseenter', () => positionPop(card));
      card.addEventListener('focusin', () => positionPop(card));
    });
  };
  window.addEventListener('load', () => setTimeout(renderReal, 750));

  // Mobile accordion: tap "Lihat fasilitas & layanan" untuk buka/tutup panel.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.paket-toggle');
    if (!btn) return;
    const card = btn.closest('.paket-card');
    if (!card) return;
    const open = card.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.querySelector('span').textContent = open ? 'Tutup fasilitas' : 'Lihat fasilitas & layanan';
  });

  // GA4: klik WhatsApp di halaman Layanan (format sama dengan wa_click di halaman tool).
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="wa.me"]');
    if (!a || typeof window.gtag !== 'function') return;
    const card = a.closest('[data-paket-id]');
    const loc = a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : card ? 'card' : 'main';
    window.gtag('event', 'wa_click', {
      page_name: 'layanan',
      link_location: loc,
      paket_id: card ? card.dataset.paketId : '',
      paket_judul: card ? card.dataset.paketJudul : '',
      partner_name: card ? card.dataset.partner : '',
    });
  }, true);

  // GA4: klik "Paket lainnya dari travel ini" ke situs mitra.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-partner]');
    if (!a || typeof window.gtag !== 'function') return;
    window.gtag('event', 'partner_click', {
      partner_name: a.dataset.partner,
      paket_id: a.dataset.paketId,
      paket_judul: a.dataset.paket,
      link_url: a.href,
    });
  });

})();

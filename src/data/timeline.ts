import type { KaroSpot, MemoryPhoto, TimelineEvent, WishEntry } from "@/types";

export const timelineEvents: TimelineEvent[] = [
  {
    id: "t-01",
    phase: "Phase 01 · Penyambutan",
    date: "Minggu 1",
    title: "Orientasi & Penyambutan Resmi di Kantor BPS Kabupaten Karo",
    location: "Aula Kantor BPS Kab. Karo, Kabanjahe",
    officialSummary:
      "Penerimaan 12 peserta program MagangHub oleh pimpinan dan pembimbing lapangan BPS Kabupaten Karo, pengenalan tata nilai BerAKHLAK, serta penempatan ke 5 tim kerja.",
    afterHoursNote:
      "Hari pertama semua masih pakai kemeja putih paling licin, masih jaim, dan belum tahu kalau meja ruang tengah bakal jadi pusat diskusi paling ramai.",
    tags: ["Onboarding", "Pengarahan", "Pembagian Tim"],
  },
  {
    id: "t-02",
    phase: "Phase 02 · Fondasi",
    date: "Minggu 2 – 4",
    title: "Pelatihan Metodologi Survei, Pengolahan Data & Sistem Kerja",
    location: "Ruang IPDS & Ruang Rapat BPS Kab. Karo",
    officialSummary:
      "Pendalaman instrumen Susenas, Sakernas, KSA, PDRB, serta standar pelayanan PST. Tim TI mulai memetakan kebutuhan dashboard monitoring dan validasi data.",
    afterHoursNote:
      "Mulai hafal jam gorengan datang di kantin dan paham bahwa kopi panas Kabanjahe adalah bahan bakar utama menghadapi kode error.",
    tags: ["Metodologi BPS", "Pelatihan", "Perancangan Sistem"],
  },
  {
    id: "t-03",
    phase: "Phase 03 · Turun Lapangan",
    date: "Bulan 2 – 3",
    title: "Ekspedisi Pendataan Lapangan di Dataran Tinggi Karo",
    location: "Berastagi, Tigapanah, Merek & Kabanjahe",
    officialSummary:
      "Pelaksanaan pendampingan survei lapangan: pengamatan titik KSA, verifikasi blok sensus, survei hotel TPK Berastagi, serta pembinaan statistik sektoral Desa Cantik.",
    afterHoursNote:
      "Berangkat pagi menembus kabut Sinabung, pulangnya bawa oleh-oleh jeruk manis dari responden sekaligus puluhan foto candid di mobil dinas.",
    tags: ["Survei Lapangan", "Desa Cantik", "KSA & Ubinan"],
  },
  {
    id: "t-04",
    phase: "Phase 04 · Akselerasi Output",
    date: "Bulan 3 – 4",
    title: "Sprint Pengembangan Dashboard, Infografis & Rekonsiliasi Data",
    location: "Kantor BPS Kab. Karo",
    officialSummary:
      "Finalisasi dashboard KaroPulse, eksekusi skrip validasi 4.200+ entri survei, penyusunan 18 infografis indikator strategis, dan pemutakhiran direktori usaha.",
    afterHoursNote:
      "Playlist musik fokus berputar non-stop, layar laptop penuh VS Code, Figma, dan Excel, tapi kekompakan tim selalu bikin deadline terasa ringan.",
    tags: ["Sprint IT", "Infografis", "Data Cleaning"],
  },
  {
    id: "t-05",
    phase: "Phase 05 · Kapsul Waktu",
    date: "Akhir Program",
    title: "Diseminasi Karya, Peluncuran Showcase & Malam Kebersamaan",
    location: "Kabanjahe & Berastagi, Sumatera Utara",
    officialSummary:
      "Presentasi laporan akhir dan serah terima portal digital MagangHub BPS Kabupaten Karo sebagai dokumentasi kontribusi dan portofolio profesional seluruh tim.",
    afterHoursNote:
      "Dari 12 orang asing dari berbagai kampus, pulang membawa keluarga baru, segudang cerita Tanah Karo, dan kenangan yang abadi di website ini.",
    tags: ["Presentasi Akhir", "Yearbook", "Kapsul Waktu"],
  },
];

export const memoryPhotos: MemoryPhoto[] = [
  {
    id: "mem-01",
    title: "Apel & Foto Perdana di Halaman BPS Karo",
    captionOfficial:
      "Dokumentasi resmi hari pertama penerimaan 12 peserta MagangHub bersama jajaran pembimbing BPS Kabupaten Karo.",
    captionAfterHours:
      "Momen paling rapi sepanjang program — sepatu masih kinclong sebelum kenal jalanan berdebu menuju lokasi ubinan.",
    date: "Minggu 1",
    location: "Kantor BPS Kab. Karo, Kabanjahe",
    category: "Kantor BPS",
    span: "wide",
    palette: "bps-blue",
  },
  {
    id: "mem-02",
    title: "Kabut Pagi Menuju Titik KSA Tigapanah",
    captionOfficial:
      "Tim Statistik Produksi melakukan pengamatan segmen Kerangka Sampel Area pada awal periode panen.",
    captionAfterHours:
      "Suhu 17°C bikin jaket rangkap dua pun tetap menggigil, tapi pemandangan ladang Karo pagi hari langsung bayar lunas semuanya.",
    date: "Bulan 2",
    location: "Kecamatan Tigapanah, Karo",
    category: "Survei Lapangan",
    span: "tall",
    palette: "sinabung-mist",
  },
  {
    id: "mem-03",
    title: "War Room Pengolahan Data & Ngoding Dashboard",
    captionOfficial:
      "Sesi kolaborasi tim Pengolahan & TI bersama tim Sosial dalam menyusun aturan validasi data Susenas.",
    captionAfterHours:
      "Meja penuh kabel charger, gelas kopi sachet, dan diskusi panas kenapa satu baris data masih belum cocok sama tabel induk.",
    date: "Bulan 3",
    location: "Ruang IPDS BPS Kab. Karo",
    category: "Kantor BPS",
    span: "square",
    palette: "night-kabanjahe",
  },
  {
    id: "mem-04",
    title: "Sesi Pembinaan Desa Cantik",
    captionOfficial:
      "Sosialisasi tata kelola statistik sektoral bersama aparatur desa untuk meningkatkan kualitas data tingkat desa.",
    captionAfterHours:
      "Habis sesi materi serius, langsung diajak ngopi dan diskusi santai di balai desa bersama perangkat desa yang super ramah.",
    date: "Bulan 3",
    location: "Desa Percontohan, Kab. Karo",
    category: "Survei Lapangan",
    span: "square",
    palette: "bps-blue",
  },
  {
    id: "mem-05",
    title: "Jagung Bakar & Evaluasi Santai di Berastagi",
    captionOfficial:
      "Kegiatan penguatan kekompakan tim setelah menyelesaikan target pencacahan akomodasi wisata kawasan Berastagi.",
    captionAfterHours:
      "Wajib hukumnya tutup minggu yang padat dengan jagung bakar hangat, bandrek susu, dan sesi curhat penuh tawa.",
    date: "Bulan 3",
    location: "Puncak Gundaling & Berastagi",
    category: "Eksplorasi Karo",
    span: "wide",
    palette: "berastagi-amber",
  },
  {
    id: "mem-06",
    title: "Makan Siang Kebersamaan Tim Lengkap 12 Orang",
    captionOfficial:
      "Momen istirahat siang lintas divisi untuk mempererat koordinasi antara 5 tim kerja di BPS Kabupaten Karo.",
    captionAfterHours:
      "Formasi lengkap 12 kepala! Susah banget ngumpulin semuanya di satu frame tanpa ada yang lagi turun lapangan.",
    date: "Bulan 4",
    location: "Kabanjahe, Tanah Karo",
    category: "Kebersamaan",
    span: "square",
    palette: "berastagi-amber",
  },
  {
    id: "mem-07",
    title: "Senja Gunung Sinabung dari Pinggir Kabanjahe",
    captionOfficial:
      "Perjalanan kembali ke kantor setelah menyelesaikan verifikasi data harga produsen pedesaan.",
    captionAfterHours:
      "Siluet Sinabung di sore hari selalu jadi pengingat betapa spesialnya penempatan MagangHub di Bumi Turang ini.",
    date: "Bulan 4",
    location: "Jalur Kabanjahe – Berastagi",
    category: "Eksplorasi Karo",
    span: "tall",
    palette: "sinabung-mist",
  },
  {
    id: "mem-08",
    title: "Uji Coba Akhir Portal MagangHub BPS Karo",
    captionOfficial:
      "Review bersama pembimbing lapangan atas prototipe final website showcase dan portofolio tim.",
    captionAfterHours:
      "Deg-degan nunggu klik demo jalan mulus tanpa bug, berakhir dengan tepuk tangan dan senyum puas seisi ruangan.",
    date: "Akhir Program",
    location: "Aula BPS Kab. Karo",
    category: "Kebersamaan",
    span: "square",
    palette: "night-kabanjahe",
  },
];

export const karoSpots: KaroSpot[] = [
  {
    id: "spot-01",
    name: "Kantor BPS Kabupaten Karo",
    district: "Kabanjahe",
    category: "Kantor",
    coordinates: { x: 48, y: 54 },
    latLng: "3.1004° N, 98.4902° E",
    officialNote:
      "Markas utama pelaksanaan program MagangHub, Ruang IPDS, Ruang PST, dan pusat koordinasi 5 tim kerja statistik.",
    afterHoursNote:
      "Rumah kedua selama program berjalan. Tempat lahirnya dashboard, ratusan baris kode, dan persahabatan 12 orang.",
    visitsCount: 120,
  },
  {
    id: "spot-02",
    name: "Kawasan Wisata & Hotel Berastagi",
    district: "Berastagi",
    category: "Survei",
    coordinates: { x: 56, y: 34 },
    latLng: "3.1945° N, 98.5086° E",
    officialNote:
      "Lokasi pencacahan rutin Survei Tingkat Penghunian Kamar (TPK) hotel serta pemantauan sektor pariwisata Karo.",
    afterHoursNote:
      "Selalu disempatkan mampir beli stroberi segar atau bandrek hangat setelah kuesioner hotel rampung.",
    visitsCount: 18,
  },
  {
    id: "spot-03",
    name: "Sentra Hortikultura & Titik KSA Tigapanah",
    district: "Tigapanah",
    category: "Survei",
    coordinates: { x: 64, y: 52 },
    latLng: "3.0891° N, 98.5542° E",
    officialNote:
      "Area pengamatan Kerangka Sampel Area (KSA) padi/jagung, pengukuran ubinan, serta verifikasi Susenas perdesaan.",
    afterHoursNote:
      "Jalur paling adem di pagi hari—sering disapa ramah petani dan kadang pulangnya dititipi jeruk manis Karo.",
    visitsCount: 24,
  },
  {
    id: "spot-04",
    name: "Viewpoint Gunung Sinabung (Lau Kawar / Simpang Empat)",
    district: "Simpang Empat & Naman Teran",
    category: "Landmark",
    coordinates: { x: 31, y: 40 },
    latLng: "3.1700° N, 98.3920° E",
    officialNote:
      "Koridor wilayah pengamatan statistik pertanian dataran tinggi di lereng timur-selatan Gunung Sinabung.",
    afterHoursNote:
      "Spot wajib berhenti 10 menit buat ambil foto tim berlatar gagahnya Gunung Sinabung yang diselimuti awan.",
    visitsCount: 9,
  },
  {
    id: "spot-05",
    name: "Pasar Tradisional & Pusat Kuliner Kabanjahe",
    district: "Kabanjahe",
    category: "Kuliner",
    coordinates: { x: 45, y: 61 },
    latLng: "3.0968° N, 98.4847° E",
    officialNote:
      "Lokasi pemantauan sampel harga komoditas pangan strategis untuk analisis dinamika harga konsumen daerah.",
    afterHoursNote:
      "Posko makan siang favorit seluruh squad: dari soto hangat, cimpa, sampai kopi Karo legendaris.",
    visitsCount: 42,
  },
  {
    id: "spot-06",
    name: "Bukit Gundaling & Pasar Buah Berastagi",
    district: "Berastagi",
    category: "Kuliner",
    coordinates: { x: 60, y: 27 },
    latLng: "3.1992° N, 98.5129° E",
    officialNote:
      "Titik pengamatan aktivitas ekonomi kreatif masyarakat dan kunjungan wisatawan akhir pekan di Kabupaten Karo.",
    afterHoursNote:
      "Tempat terbaik merayakan sprint selesai dengan jagung bakar, pemandangan Gunung Sibayak, dan angin sejuk.",
    visitsCount: 14,
  },
  {
    id: "spot-07",
    name: "Koridor Pertanian Merek & Panorama Tongging",
    district: "Merek",
    category: "Landmark",
    coordinates: { x: 69, y: 74 },
    latLng: "2.9125° N, 98.5284° E",
    officialNote:
      "Wilayah ujung selatan Kabupaten Karo yang berbatasan dengan Danau Toba, mencakup pendataan sektor perikanan & hortikultura.",
    afterHoursNote:
      "Perjalanan terjauh tapi paling spektakuler—lelah perjalanan langsung hilang lihat birunya Danau Toba dari Tongging.",
    visitsCount: 6,
  },
];

export const seedWishes: WishEntry[] = [
  {
    id: "w-01",
    sender_name: "Kepala Tim IPDS BPS Kab. Karo",
    role_or_division: "Pembimbing Lapangan · Pengolahan & TI",
    message:
      "Terima kasih kepada seluruh adik-adik MagangHub atas dedikasi luar biasa. Dashboard monitoring dan skrip validasi yang kalian bangun sangat membantu percepatan kerja tim pengolahan. Sukses terus meniti karier profesional!",
    is_approved: true,
    created_at: "2026-12-01T09:30:00Z",
  },
  {
    id: "w-02",
    sender_name: "Koordinator Statistik Sosial",
    role_or_division: "Staf BPS Kab. Karo · Statistik Sosial",
    message:
      "Energi positif kalian di lapangan dan saat pemeriksaan dokumen Susenas luar biasa! Tetap jaga integritas data dan semangat kolaborasi ke mana pun kalian melangkah setelah ini.",
    is_approved: true,
    created_at: "2026-12-03T14:15:00Z",
  },
  {
    id: "w-03",
    sender_name: "Heykel Prayogi Timanta Ginting",
    role_or_division: "Peserta MagangHub · Lead Developer",
    message:
      "Menjadi bagian dari 12 talenta di BPS Kabupaten Karo adalah pengalaman terbaik yang mengasah kemampuan teknis sekaligus empati sosial. Mejuah-juah, semoga kapsul waktu digital ini selalu mengingatkan kita pada hangatnya Tanah Karo!",
    is_approved: true,
    created_at: "2026-12-05T16:45:00Z",
  },
  {
    id: "w-04",
    sender_name: "Pengawas Lapangan Produksi",
    role_or_division: "Staf BPS Kab. Karo · Statistik Produksi",
    message:
      "Salute untuk tim yang tetap semangat berangkat subuh menembus kabut Tigapanah demi data KSA dan ubinan yang akurat. Kantor pasti terasa lebih sepi tanpa keramaian kalian!",
    is_approved: true,
    created_at: "2026-12-07T11:20:00Z",
  },
];

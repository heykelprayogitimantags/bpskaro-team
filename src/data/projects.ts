import type { Project, ProjectCategory } from "@/types";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Sistem & Web",
  "Pengolahan Data",
  "Infografis",
  "Survei Lapangan",
];

export const projects: Project[] = [
  {
    id: "p-01",
    slug: "karo-survey-tracker",
    title: "KaroPulse — Dashboard Monitoring Progres Pendataan",
    subtitle: "Web aplikasi internal pemantauan capaian survei per kecamatan",
    category: "Sistem & Web",
    division: "Pengolahan & TI",
    period: "Bulan 2 – Bulan 4",
    summary:
      "Sistem dashboard berbasis web untuk memantau progres pengumpulan dan entri dokumen survei lapangan secara real-time di 17 kecamatan Kabupaten Karo.",
    problem:
      "Rekapitulasi progres harian petugas pencacah lapangan sebelumnya masih tersebar di beberapa file spreadsheet terpisah sehingga tim pengolahan kesulitan melihat kecamatan mana yang mengalami keterlambatan.",
    solution:
      "Membangun antarmuka dashboard terpusat dengan filter per survei (Susenas, Sakernas, Ubinan), indikator progres otomatis, serta ekspor ringkasan harian siap rapat evaluasi.",
    impact:
      "Memangkas waktu kompilasi laporan progres mingguan dari 3 jam menjadi di bawah 10 menit dan memudahkan pembimbing lapangan mengambil keputusan tindak lanjut.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Recharts"],
    metrics: [
      { label: "Cakupan Wilayah", value: "17 Kecamatan" },
      { label: "Efisiensi Rekap", value: "85% Lebih Cepat" },
      { label: "Pengguna Aktif", value: "Tim IPDS & Pengawas" },
    ],
    contributorSlugs: [
      "heykel-prayogi-timanta-ginting",
      "cecilia-br-perangin-angin",
      "fandyoka-perangin-angin",
    ],
    coverAccent: "blue",
    featured: true,
  },
  {
    id: "p-02",
    slug: "maganghub-bps-karo-showcase",
    title: "MagangHub BPS Karo — Digital Showcase & Yearbook",
    subtitle: "Platform portofolio kolaboratif & kapsul waktu digital 12 talenta",
    category: "Sistem & Web",
    division: "Pengolahan & TI",
    period: "Bulan 4 – Akhir Program",
    summary:
      "Website interaktif Dual-Mode (Official & After-Hours) yang mendokumentasikan profil 12 anggota, output statistik, peta jejak Karo, serta Wall of Wishes real-time.",
    problem:
      "Kontribusi kerja nyata dan kenangan tim magang sering kali berakhir hanya di arsip folder lokal tanpa dokumentasi publik yang rapi dan berstandar industri.",
    solution:
      "Mengembangkan web Next.js App Router dengan Dual-Mode theme engine, Shareable Digital ID Card, Command Palette (Ctrl+K), serta buku tamu real-time berbasis Supabase.",
    impact:
      "Menjadi portofolio profesional bersama yang siap ditautkan di CV/LinkedIn anggota sekaligus kenang-kenangan digital resmi bagi BPS Kabupaten Karo.",
    techStack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase"],
    metrics: [
      { label: "Profil Anggota", value: "12 Talenta" },
      { label: "Mode Pengalaman", value: "Official & After-Hours" },
      { label: "Skor Performa", value: "Mobile-First & A11y" },
    ],
    contributorSlugs: [
      "heykel-prayogi-timanta-ginting",
      "cecilia-br-perangin-angin",
      "ilham-ramadhan-kembaren",
      "grace-natalia-perangin-angin",
    ],
    coverAccent: "indigo",
    featured: true,
  },
  {
    id: "p-03",
    slug: "validasi-otomatis-susenas-sakernas",
    title: "Pipeline Validasi & Cleaning Data Susenas-Sakernas",
    subtitle: "Skrip otomasi pengecekan anomali kode wilayah dan konsistensi isian",
    category: "Pengolahan Data",
    division: "Pengolahan & TI",
    period: "Bulan 1 – Bulan 3",
    summary:
      "Rangkaian skrip Python dan formula terstruktur untuk mendeteksi anomali isian kuesioner serta ketidaksesuaian Master File Wilayah sebelum tahap tabulasi final.",
    problem:
      "Ratusan baris entri mikro membutuhkan verifikasi silang antar-blok pertanyaan secara berulang sehingga rentan terjadi human-error saat dikejar tenggat waktu.",
    solution:
      "Menyusun rule-based validation script yang otomatis menandai baris inkonsisten, mengecek rentang nilai wajar, dan menghasilkan log koreksi per petugas.",
    impact:
      "Membantu tim Statistik Sosial dan IPDS menyelesaikan tahap data cleaning lebih cepat dengan tingkat konsistensi logika antar-variabel yang lebih tinggi.",
    techStack: ["Python", "Pandas", "SQL", "Excel Automation"],
    metrics: [
      { label: "Baris Tervalidasi", value: "4.200+ Entri" },
      { label: "Aturan Cek", value: "28 Rule Konsistensi" },
      { label: "Pengurangan Error", value: "92% Anomali Terdeteksi" },
    ],
    contributorSlugs: [
      "fandyoka-perangin-angin",
      "heykel-prayogi-timanta-ginting",
      "aikel-doanta-s-depari",
      "gelnesia-pricilia-br-purba",
    ],
    coverAccent: "teal",
    featured: true,
  },
  {
    id: "p-04",
    slug: "seri-infografis-karo-dalam-angka",
    title: "Seri Infografis Indikator Strategis Kabupaten Karo",
    subtitle: "Visualisasi publikasi IPM, Ketahanan Pangan, & Pariwisata Berastagi",
    category: "Infografis",
    division: "Neraca & Analisis",
    period: "Bulan 2 – Bulan 4",
    summary:
      "Paket 15+ infografis dan kartu data ringkas yang menerjemahkan tabel PDRB, inflasi daerah, dan capaian IPM Kabupaten Karo menjadi visual komunikatif.",
    problem:
      "Masyarakat umum dan mahasiswa sering kesulitan membaca tabel statistik multi-tahun dalam dokumen PDF tebal saat mencari informasi cepat.",
    solution:
      "Kolaborasi tim Neraca, Sosial, dan UI/UX untuk mengkurasi metrik kunci menjadi infografis standar warna korporat BPS yang ramah dibagikan di media sosial dan Pojok Statistik.",
    impact:
      "Meningkatkan keterbacaan rilis data strategis di lingkungan layanan PST serta mempermudah sosialisasi program Desa Cantik.",
    techStack: ["Figma", "Adobe Illustrator", "R Studio", "Canva Pro"],
    metrics: [
      { label: "Total Infografis", value: "18 Publikasi Visual" },
      { label: "Topik Utama", value: "IPM, PDRB, Hortikultura" },
      { label: "Kanal Distribusi", value: "PST & Media Resmi" },
    ],
    contributorSlugs: [
      "cecilia-br-perangin-angin",
      "bagus-santoso-pinem",
      "sinta-marito-sinaga",
      "erica-mentari-br-purba",
    ],
    coverAccent: "blue",
  },
  {
    id: "p-05",
    slug: "pendampingan-ksa-ubinan-hortikultura",
    title: "Pemetaan & Pendampingan Survei KSA dan Ubinan Karo",
    subtitle: "Pengamatan produktivitas komoditas pangan & hortikultura dataran tinggi",
    category: "Survei Lapangan",
    division: "Statistik Produksi",
    period: "Bulan 1 – Bulan 4",
    summary:
      "Dukungan penuh pencacahan lapangan Kerangka Sampel Area (KSA), pengukuran ubinan panen, serta verifikasi harga produsen sayur dan buah di sentra produksi Karo.",
    problem:
      "Kondisi geografis dataran tinggi Karo dan cuaca berkabut di beberapa kecamatan membutuhkan ketepatan koordinat titik amat serta verifikasi langsung di lahan petani.",
    solution:
      "Melakukan pendampingan lapangan bersama pengawas produksi, mencatat koordinat lokasi pengamatan, dan merekonsiliasi data luas tanam-panen secara sistematis.",
    impact:
      "Memperkuat akurasi series data produksi pertanian unggulan Kabupaten Karo serta memperkaya dokumentasi geospasial tim.",
    techStack: ["QGIS", "KSA Mobile", "Geo-Tagging", "Excel"],
    metrics: [
      { label: "Titik Amat", value: "45+ Segmen KSA" },
      { label: "Komoditas", value: "Padi, Jagung, Jeruk, Kol" },
      { label: "Kecamatan", value: "Tigapanah, Berastagi, Merek" },
    ],
    contributorSlugs: [
      "aditya-secchal-suranta-tarigan",
      "alya-zahra-nasution",
      "gelnesia-pricilia-br-purba",
    ],
    coverAccent: "amber",
  },
  {
    id: "p-06",
    slug: "literasi-desa-cantik-dan-layanan-pst",
    title: "Modul Literasi Desa Cantik & Digitalisasi Arsip PST",
    subtitle: "Penguatan statistik sektoral desa & optimalisasi layanan pengguna data",
    category: "Survei Lapangan",
    division: "Umum",
    period: "Bulan 2 – Bulan 4",
    summary:
      "Inisiatif gabungan tim Umum dan Statistik Sosial untuk menyusun panduan praktis pengelolaan data profil desa serta merapikan indeks arsip konsultasi di Pelayanan Statistik Terpadu.",
    problem:
      "Perangkat desa membutuhkan panduan ringkas yang mudah dipraktikkan saat memutakhirkan monografi desa, sementara arsip permintaan data PST perlu pencarian cepat.",
    solution:
      "Menyusun buku saku literasi statistik desa yang aplikatif dan katalog indeks permintaan data PST berbasis spreadsheet terstruktur.",
    impact:
      "Mempermudah sesi pembinaan Desa Cantik di lapangan dan mempercepat penelusuran riwayat layanan konsultasi data mahasiswa.",
    techStack: ["Google Workspace", "Notion", "Canva", "Public Speaking"],
    metrics: [
      { label: "Desa Dampingan", value: "3 Desa Percontohan" },
      { label: "Layanan PST", value: "120+ Kunjungan" },
      { label: "Arsip Terindeks", value: "100% Terkatalog" },
    ],
    contributorSlugs: [
      "erica-mentari-br-purba",
      "ilham-ramadhan-kembaren",
      "grace-natalia-perangin-angin",
      "aikel-doanta-s-depari",
    ],
    coverAccent: "teal",
  },
];

export function getProjectsByMemberSlug(slug: string): Project[] {
  return projects.filter((p) => p.contributorSlugs.includes(slug));
}

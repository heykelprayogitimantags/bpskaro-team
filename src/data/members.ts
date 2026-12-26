import type { BPSDivision, Member } from "@/types";

export const BPS_DIVISIONS: BPSDivision[] = [
  "Pengolahan & TI",
  "Statistik Sosial & Analisis",
  "Statistik Sosial",
  "Statistik Produksi & Distribusi",
  "Statistik Produksi",
  "Neraca & Analisis",
  "Humas & Diseminasi Statistik",
  "Subbagian Umum (Keuangan)",
  "Subbagian Umum (Pengelolaan BMN)",
  "Umum",
];

export const members: Member[] = [
  {
    id: "m-01",
    slug: "heykel-prayogi-timanta-ginting",
    name: "Heykel Prayogi Timanta Ginting",
    nickname: "Heykel / Lead Dev",
    idBadgeNumber: "MHB-KARO-01",
    division: "Pengolahan & TI",
    officialRole: "Asisten Pranata Komputer & Full-Stack Developer",
    afterHoursTitle: "Arsitek Web Tim & Tukang Validasi Data",
    university: "Politeknik Negeri Medan",
    major: "Teknologi Rekayasa Perangkat Lunak (S.Tr.Kom.)",
    hometown: "Medan, Sumatera Utara",
    formalAvatar: "/images/foto-kaell.jpeg",
    candidAvatar: "/images/foto-kaell.jpeg",
    officialBio:
      "Berperan sebagai Asisten Pranata Komputer di BPS Kabupaten Karo dengan fokus pada validasi dan verifikasi data statistik (NTP dan SBR), tata letak publikasi menggunakan Adobe InDesign, pemeliharaan infrastruktur IT kantor, serta menjadi arsitek utama pengembangan web showcase tim MagangHub.",
    afterHoursStory:
      "Kalau ada kendala jaringan, PC kantor error, atau layout tabel publikasi yang geser, meja Heykel langsung jadi rujukan utama. Di luar jam kerja, paling betah ngulik kode Next.js sambil menikmati udara sejuk Kabanjahe.",
    highlights: [
      "Melakukan validasi, verifikasi, dan tabulasi data survei statistik (NTP & SBR)",
      "Menyusun tata letak dan formatting publikasi resmi BPS menggunakan Adobe InDesign",
      "Merancang dan membangun arsitektur penuh portal web showcase MagangHub BPS Kab. Karo",
      "Menangani pemeliharaan workstation dan dukungan teknis IT internal kantor",
    ],
    skills: [
      "Next.js",
      "TypeScript",
      "Python",
      "React",
      "Tailwind CSS",
      "Entity Framework Core",
      "PostgreSQL",
      "Adobe InDesign",
      "Git & GitHub",
      "Supabase",
    ],
    funFacts: [
      "Lulusan Cum Laude TRPL Polmed yang merangkap tugas antara ngoding sistem dan merapikan layout InDesign",
      "Selalu punya stok skrip Python untuk mempercepat pengecekan anomali data Excel",
      "Paling anti melihat tabel publikasi yang garisnya tidak sejajar 1 milimeter pun",
    ],
    quoteOfficial:
      "Integritas data statistik dimulai dari ketelitian dalam proses validasi dan ketepatan penyajiannya kepada publik.",
    quoteAfterHours:
      "Deploy sukses ke Vercel tanpa merah di console adalah bentuk healing terbaik setelah seharian validasi data.",
    isLeadDeveloper: true,
    socials: {
      github: "https://github.com/heykelprayogitimantags?tab=repositories",
      linkedin: "https://www.linkedin.com/in/heykelprayogitimanta/",
      instagram: "https://instagram.com/username-kamu",
      email: "heykelprayogi123@gmail.com",
    },
  },
  {
    id: "m-02",
    slug: "cecilia-br-perangin-angin",
    name: "Cecilia Br Perangin-angin",
    nickname: "Cecilia / Statistisi",
    idBadgeNumber: "MHB-1211-04",
    division: "Statistik Produksi & Distribusi",
    officialRole: "Asisten Statistisi",
    afterHoursTitle: "Ratu Ketelitian Tabel & Penyemangat Tim",
    university: "Universitas Negeri Medan",
    major: "Matematika (S.Mat.)",
    hometown: "Kabanjahe, Karo",
    formalAvatar: "/images/foto-cecil.jpeg",
    candidAvatar: "/images/foto-cecil.jpeg",
    officialBio:
      "Berperan sebagai Asisten Statistisi di BPS Kabupaten Karo dengan fokus pada pengolahan data survei sektor produksi dan distribusi, verifikasi konsistensi tabulasi indikator daerah, serta penyusunan rekapitulasi data untuk publikasi resmi.",
    afterHoursStory:
      "Punya ketelitian luar biasa saat mengecek rumus dan selisih angka pada lembar kerja besar. Di sela kesibukan validasi data, Cecilia selalu membawa suasana ceria di ruang kerja dan paling semangat kalau tim berencana kulineran atau berfoto bersama.",
    highlights: [
      "Melakukan pengolahan, pemeriksaan, dan tabulasi data survei statistik Kabupaten Karo",
      "Memastikan akurasi dan konsistensi penghitungan indikator sebelum tahap publikasi",
      "Mendukung penyusunan tabel statistik kecamatan dan kabupaten untuk kebutuhan publikasi",
    ],
    skills: [
      "Mathematical & Statistical Modeling",
      "Data Analysis",
      "Microsoft Excel",
      "SPSS",
      "R / Python Dasar",
      "Survey Data Validation",
      "Quantitative Tabulation",
    ],
    funFacts: [
      "Lulusan Sarjana Matematika Unimed yang langsung akrab dengan berbagai rumus agregasi data BPS",
      "Selalu teliti mengecek ulang setiap baris angka agar tidak ada kesalahan pembulatan",
      "Salah satu anggota tim yang paling menjaga kerapian catatan dan dokumen kerja",
    ],
    quoteOfficial:
      "Ketelitian matematis dan konsistensi pengolahan data adalah fondasi utama dalam menghasilkan statistik yang tepercaya.",
    quoteAfterHours:
      "Selama rumus Excel tidak error dan hasil penjumlahan sudah klop, hari kerja terasa jauh lebih damai.",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      email: "cecilia.perangin@example.com",
    },
  },
  {
    id: "m-03",
    slug: "fandyoka-perangin-angin",
    name: "Fandyoka Perangin-angin",
    nickname: "Fandyoka / Prakom",
    idBadgeNumber: "MHB-KARO-03",
    division: "Pengolahan & TI",
    officialRole: "Asisten Pranata Komputer & IoT Infrastructure Specialist",
    afterHoursTitle: "Mekanik Mikrokontroler & Penjaga Server Tim",
    university: "Universitas Teknologi Yogyakarta",
    major: "Teknologi Informasi / Teknik Komputer",
    hometown: "Kabanjahe, Karo",
    formalAvatar: "/images/foto-fandy.jpeg",
    candidAvatar: "/images/foto-fandy.jpeg",
    officialBio:
      "Berperan sebagai Asisten Pranata Komputer di BPS Kabupaten Karo dengan fokus pada pemeliharaan infrastruktur jaringan, integrasi sistem berbasis perangkat IoT / mikrokontroler, optimalisasi jaringan kantor, serta pengolahan data lapangan.",
    afterHoursStory:
      "Kalau ada kabel LAN putus, router butuh restart, atau ide eksperimen sensor berbasis IoT, Fandyoka orang pertama yang siap bongkar-pasang. Sering terlihat bawa toolkit kecil ke kantor sambil bawa camilan khas Kabanjahe.",
    highlights: [
      "Mengonfigurasi dan memelihara infrastruktur jaringan & server lokal BPS Kab. Karo",
      "Merancang purwarupa sistem monitoring lingkungan kantor berbasis IoT (mikrokontroler)",
      "Melakukan verifikasi, validasi, dan entri data survei lapangan BPS",
      "Membantu pemeliharaan perangkat keras & workstation internal tim MagangHub",
    ],
    skills: [
      "IoT (Arduino, ESP32, Raspberry Pi)",
      "C / C++",
      "Python",
      "Computer Networking (MikroTik, LAN)",
      "Linux / Bash",
      "Hardware Troubleshooting",
      "JavaScript",
      "PostgreSQL",
      "Data Validation",
    ],
    funFacts: [
      "Bisa betah berjam-jam mengotak-atik kabel jumper & mikrokontroler di pojok ruangan",
      "Anak rantau dari UTY Yogyakarta yang selalu kangen makanan angkringan tapi tetap cinta kopi Karo",
      "Selalu punya cara kreatif mengatasi perangkat elektronik yang 'ngadat' tanpa ganti baru",
    ],
    quoteOfficial:
      "Infrastruktur teknologi yang kokoh dan konektivitas yang stabil adalah tulang punggung dari kelancaran diseminasi data statistik.",
    quoteAfterHours:
      "Kalau sistem bisa otomatis pakai sensor, kenapa harus dicek manual setiap jam?",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      email: "fandyoka.perangin@example.com",
    },
  },
  {
    id: "m-04",
    slug: "aikel-doanta-s-depari",
    name: "Aikel Doanta S Depari",
    nickname: "Aikel / Statistisi",
    idBadgeNumber: "MHB-1211-03",
    division: "Statistik Sosial & Analisis",
    officialRole: "Asisten Statistisi",
    afterHoursTitle: "Pawang Angka & Detektif Anomali Data",
    university: "Universitas Sumatera Utara",
    major: "Statistika (D-III)",
    hometown: "Kabanjahe, Karo",
    formalAvatar: "/images/foto-aikel.jpeg",
    candidAvatar: "/images/foto-aikel.jpeg",
    officialBio:
      "Berperan sebagai Asisten Statistisi di BPS Kabupaten Karo dengan fokus pada pengolahan data survei sosial dan ekonomi, penghitungan indikator statistik daerah, pengecekan konsistensi tabulasi, serta penyusunan analisis data untuk publikasi resmi.",
    afterHoursStory:
      "Kalau tim lain pusing melihat deretan angka ribuan baris di Excel, Aikel justru paling santai membacanya sambil mencari selisih desimal yang tersembunyi. Jadi andalan utama setiap tim butuh validasi rumus statistik atau rujukan kuliner enak di Kabanjahe.",
    highlights: [
      "Melakukan pengolahan, tabulasi, dan analisis data survei statistik Kabupaten Karo",
      "Memastikan konsistensi dan akurasi angka indikator sebelum tahap publikasi resmi",
      "Membantu penyusunan ringkasan analisis statistik untuk mendukung diseminasi data",
    ],
    skills: [
      "Statistical Analysis",
      "SPSS",
      "R / RStudio",
      "Microsoft Excel",
      "Survey Data Processing",
      "Data Validation & Tabulation",
      "Quantitative Research",
    ],
    funFacts: [
      "Lulusan D-III Statistika USU yang langsung 'klik' kalau diajak ngobrol soal sampel dan varians",
      "Bisa menemukan angka yang tidak sinkron di tabel dalam hitungan detik",
      "Selalu jadi penengah kalau diskusi tim antara anak IT dan anak statistik mulai memanas",
    ],
    quoteOfficial:
      "Di balik setiap angka statistik yang dirilis, ada ketelitian metodologi untuk menggambarkan kondisi masyarakat secara objektif.",
    quoteAfterHours:
      "Kalau p-value sudah signifikan dan tabel sudah balance, saatnya ngopi santai tanpa beban.",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      email: "aikel.depari@example.com",
    },
  },
  {
    id: "m-05",
    slug: "gelnesia-pricilia-br-purba",
    name: "Gelnesia Pricilia Br Purba",
    nickname: "Nesia / Humas",
    idBadgeNumber: "MHB-1211-05",
    division: "Humas & Diseminasi Statistik",
    officialRole: "Asisten Humas",
    afterHoursTitle: "Wajah Pelayanan Publik & Kapten Konten Tim",
    university: "Universitas Sumatera Utara",
    major: "Manajemen (S.M.)",
    hometown: "Kabanjahe, Karo",
    formalAvatar: "/images/foto-nesia.jpeg",
    candidAvatar: "/images/foto-nesia.jpeg",
    officialBio:
      "Berperan sebagai Asisten Humas di BPS Kabupaten Karo dengan fokus pada pelayanan konsultasi statistik terpadu (PST), pengelolaan komunikasi publik dan media sosial instansi, dokumentasi kegiatan diseminasi, serta mendukung kegiatan sosialisasi literasi statistik kepada masyarakat.",
    afterHoursStory:
      "Andalan utama tim kalau sudah urusan komunikasi eksternal, protokol acara, atau mengatur gaya foto bersama supaya tidak ada yang merem. Pembawaannya yang ramah bikin suasana ruangan kerja maupun saat turun sosialisasi selalu terasa hangat dan cair.",
    highlights: [
      "Mendukung operasional Pelayanan Statistik Terpadu (PST) dan edukasi pengguna data di BPS Kab. Karo",
      "Menyusun materi komunikasi publik, dokumentasi acara, dan konten diseminasi informasi statistik",
      "Terlibat aktif dalam kegiatan sosialisasi sensus/survei serta relasi kelembagaan daerah",
    ],
    skills: [
      "Public Relations & Communication",
      "Content Creation & Copywriting",
      "Public Speaking & Moderation",
      "Event & Protocol Management",
      "Social Media Management",
      "Canva / Visual Communication",
      "Service Excellence",
    ],
    funFacts: [
      "Lulusan Sarjana Manajemen USU yang paling sigap menyambut tamu dan melayani konsultasi data",
      "Selalu jadi pengarah gaya dadakan setiap kali tim MagangHub berfoto di kantor maupun di lapangan",
      "Punya catatan agenda kegiatan kantor paling lengkap dibanding anggota tim lainnya",
    ],
    quoteOfficial:
      "Statistik yang berkualitas akan semakin bermakna ketika dikomunikasikan dengan bahasa yang ramah, jelas, dan mudah dipahami masyarakat.",
    quoteAfterHours:
      "Satu take foto sudah cukup—kecuali pencahayaannya kurang pas, ulang sekali lagi ya!",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      email: "gelnesia.purba@example.com",
    },
  },
  {
    id: "m-06",
    slug: "erica-mentari-br-purba",
    name: "Erica Mentari Br Purba",
    nickname: "Erica / Keuangan",
    idBadgeNumber: "MHB-1211-06",
    division: "Subbagian Umum (Keuangan)",
    officialRole: "Asisten Pengelola Keuangan",
    afterHoursTitle: "Menteri Keuangan Tim & Penjaga Kas MagangHub",
    university: "Universitas Prima Indonesia",
    major: "Manajemen (S.M.)",
    hometown: "Kabanjahe, Karo",
    formalAvatar: "/images/foto-erica.jpeg",
    candidAvatar: "/images/foto-erica.jpeg",
    officialBio:
      "Berperan sebagai Asisten Pengelola Keuangan di BPS Kabupaten Karo dengan fokus pada administrasi keuangan, verifikasi dokumen pertanggungjawaban (SPJ) kegiatan survei dan sensus, pencatatan realisasi anggaran belanja operasional, serta penyusunan laporan keuangan dinas.",
    afterHoursStory:
      "Paling teliti kalau sudah urusan mencocokkan nota, kuitansi, dan rincian pengeluaran kegiatan. Kalau ada selisih satu rupiah pun pasti dicari sampai ketemu. Di sela kesibukan angka-angka anggaran, Erica selalu jadi andalan tim saat merencanakan budget makan bersama atau kas patungan tim.",
    highlights: [
      "Melakukan verifikasi kelengkapan dan validasi dokumen SPJ kegiatan survei rutin BPS Kabupaten Karo",
      "Membantu pencatatan dan pelaporan realisasi anggaran belanja operasional kantor",
      "Menyusun rekapitulasi administrasi pengeluaran kegiatan serta diseminasi data tim",
    ],
    skills: [
      "Financial Management",
      "Financial Administration",
      "Accounting & Bookkeeping",
      "Microsoft Excel (Advanced)",
      "Budgeting & Cost Estimation",
      "SPJ Verification & Auditing",
      "Financial Reporting",
    ],
    funFacts: [
      "Lulusan S-1 Manajemen Universitas Prima Indonesia yang sigap menghitung efisiensi anggaran",
      "Buku kas tim MagangHub dipegang Erica, dijamin tercatat rapi hingga desimal terakhir",
      "Paling tidak tahan melihat tumpukan kuitansi atau nota yang tidak diurutkan sesuai tanggal",
    ],
    quoteOfficial:
      "Transparansi, akuntabilitas, dan ketelitian dalam setiap rupiah anggaran adalah kunci kelancaran seluruh operasional statistik.",
    quoteAfterHours:
      "Semua pengeluaran sudah terverifikasi, semua nota sudah balance—saatnya istirahat dengan tenang.",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      email: "erica.purba@example.com",
    },
  },
  {
    id: "m-07",
    slug: "aditya-secchal-suranta-tarigan",
    name: "Aditya Secchal Suranta Tarigan",
    nickname: "Aditya / BMN",
    idBadgeNumber: "MHB-1211-07",
    division: "Subbagian Umum (Pengelolaan BMN)",
    officialRole: "Asisten Pengelola BMN",
    afterHoursTitle: "Kapten Inventaris Kantor & Pengawal Aset BPS",
    university: "Universitas Pembangunan Panca Budi",
    major: "Manajemen (S.M.)",
    hometown: "Kabanjahe, Karo",
    formalAvatar: "/images/foto-adit.jpeg",
    candidAvatar: "/images/foto-adit.jpeg",
    officialBio:
      "Berperan sebagai Asisten Pengelola Barang Milik Negara (BMN) di BPS Kabupaten Karo dengan fokus pada inventarisasi aset negara, pemeliharaan sarana dan prasarana kantor, administrasi penatausahaan BMN melalui sistem informasi, serta pelaporan mutasi dan opname fisik barang.",
    afterHoursStory:
      "Paling hafal letak setiap aset, nomor inventaris, dan kondisi fasilitas kantor BPS Karo. Kalau ada barang baru yang masuk atau tim butuh sarana pendukung lapangan, Aditya adalah orang pertama yang sigap mengaturnya. Orangnya ramah, humoris, dan selalu menghidupkan suasana di sela-sela rutinitas pendataan.",
    highlights: [
      "Melakukan inventarisasi, kodifikasi, dan penatausahaan Barang Milik Negara (BMN) BPS Kabupaten Karo",
      "Membantu pemeliharaan sarana prasarana serta fasilitas operasional survei lapangan",
      "Menyusun laporan opname fisik berkala untuk akuntabilitas pengelolaan aset negara",
    ],
    skills: [
      "Asset Management & Penatausahaan BMN",
      "Inventory Control & Auditing",
      "Microsoft Excel (Data Inventaris)",
      "Facilities & Logistics Management",
      "Procurement Administration",
      "Documentation & Record Keeping",
      "Strategic Management",
    ],
    funFacts: [
      "Lulusan Sarjana Manajemen Universitas Pembangunan Panca Budi yang fasih mengelola aset logistik",
      "Bisa mengingat nomor seri dan status perangkat kerja tim tanpa perlu membuka buku catatan",
      "Selalu punya solusi taktis kalau ada kendala logistik saat tim harus bergerak ke lapangan",
    ],
    quoteOfficial:
      "Penataan dan pemeliharaan aset negara yang tertib adalah fondasi kenyamanan kerja dan kelancaran setiap program statistik daerah.",
    quoteAfterHours:
      "Semua barang terdata, semua aset berlabel—aman, terkendali, siap gas lapangan!",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      email: "aditya.tarigan@example.com",
    },
  },
  {
    id: "m-08",
    slug: "alya-zahra-nasution",
    name: "Alya Zahra Nasution",
    nickname: "Alya",
    idBadgeNumber: "MHB-KARO-08",
    division: "Statistik Produksi",
    officialRole: "Industrial & Tourism Statistics Intern",
    afterHoursTitle: "Pencatat Rekomendasi Kuliner & Hotel Berastagi",
    university: "Universitas Muhammadiyah Sumatera Utara",
    major: "Manajemen",
    hometown: "Medan",
    formalAvatar: "",
    candidAvatar: "",
    officialBio:
      "Membantu pencacahan Survei Tingkat Penghunian Kamar (TPK) hotel dan akomodasi wisata di kawasan Berastagi-Karo serta pemutakhiran direktori industri pengolahan mikro-kecil.",
    afterHoursStory:
      "Karena sering survei ke hotel dan destinasi wisata Berastagi, Alya otomatis jadi konsultan staycation dan spot nongkrong buat seluruh anggota MagangHub.",
    highlights: [
      "Updating direktori usaha akomodasi dan restoran kawasan wisata Karo",
      "Pengolahan bulanan Tingkat Penghunian Kamar (TPK) hotel berbintang & non-bintang",
      "Koordinasi respon kuesioner dengan pelaku usaha pariwisata",
    ],
    skills: ["Analisis Pariwisata", "Survei Perusahaan", "Microsoft Office", "Komunikasi"],
    funFacts: [
      "Punya daftar rating bandrek paling enak di sekitaran Pasar Buah Berastagi",
      "Selalu kedinginan di ruangan ber-AC meski suhu luar Kabanjahe 19°C",
    ],
    quoteOfficial:
      "Data pariwisata dan industri menjadi kompas pemulihan ekonomi kreatif daerah.",
    quoteAfterHours:
      "Dinginnya Berastagi cuma bisa dilawan sama jaket tebal dan jagung bakar.",
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "m-09",
    slug: "bagus-santoso-pinem",
    name: "Bagus Santoso Pinem",
    nickname: "Bagus",
    idBadgeNumber: "MHB-KARO-09",
    division: "Neraca & Analisis",
    officialRole: "PDRB & Macroeconomic Analysis Intern",
    afterHoursTitle: "Pembaca Grafik IHK & Pencinta Diskusi Ekonomi",
    university: "Universitas Brawijaya",
    major: "Ilmu Ekonomi",
    hometown: "Kabanjahe, Karo",
    formalAvatar: "",
    candidAvatar: "",
    officialBio:
      "Berkontribusi dalam penyusunan tabulasi Produk Domestik Regional Bruto (PDRB) menurut lapangan usaha serta analisis pertumbuhan ekonomi dan inflasi wilayah Kabupaten Karo.",
    afterHoursStory:
      "Suka tiba-tiba bahas korelasi harga cabai merah di Pasar Kabanjahe terhadap inflasi bulanan sambil ngemil kacang goreng. Partner debat sehat paling seru saat istirahat.",
    highlights: [
      "Asistensi penyusunan data pendukung PDRB ADHB dan ADHK Kabupaten Karo",
      "Analisis kontribusi sektor pertanian terhadap struktur ekonomi Karo",
      "Penyusunan brief indikator makroekonomi triwulanan",
    ],
    skills: ["Ekonomi Makro", "PDRB", "EViews", "Stata", "Financial Modeling"],
    funFacts: [
      "Baca berita rilis BPS pusat sudah kayak baca skor bola",
      "Tidak pernah keluar rumah tanpa membawa catatan kecil",
    ],
    quoteOfficial:
      "Membaca neraca wilayah berarti memahami denyut nadi pertumbuhan ekonomi masyarakat.",
    quoteAfterHours:
      "Kalau harga cabai naik, bukan cuma ibu-ibu yang panik, anak Neraca juga ikut mikir.",
    socials: {
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "m-10",
    slug: "sinta-marito-sinaga",
    name: "Sinta Marito Sinaga",
    nickname: "Sinta",
    idBadgeNumber: "MHB-KARO-10",
    division: "Neraca & Analisis",
    officialRole: "Price Statistics & Regional Analysis Intern",
    afterHoursTitle: "Detektif Harga Pasar & Penyusun Catatan Rapi",
    university: "Universitas Sumatera Utara",
    major: "Ekonomi Pembangunan",
    hometown: "Tebing Tinggi",
    formalAvatar: "",
    candidAvatar: "",
    officialBio:
      "Mendukung pemantauan data statistik harga konsumen, survei harga produsen pedesaan, serta penyusunan narasi analisis untuk publikasi Kabupaten Karo Dalam Angka.",
    afterHoursStory:
      "Paling hafal jadwal hari pekan di pasar tradisional Karo dan suka membandingkan harga buah lokal demi kepentingan survei sekaligus belanja tim.",
    highlights: [
      "Rekonsiliasi series data harga komoditas pangan strategis",
      "Editing tabel dan narasi bab ekonomi publikasi Karo Dalam Angka",
      "Visualisasi tren inflasi tahunan dengan grafik interaktif",
    ],
    skills: ["Statistik Harga", "Tabulasi Data", "Excel", "R", "Technical Writing"],
    funFacts: [
      "Selalu teliti mengecek tanda koma dan titik pada tabel ribuan angka",
      "Suka mengoleksi gantungan kunci motif etnik Sumatera Utara",
    ],
    quoteOfficial:
      "Stabilitas data harga menjaga ketepatan kebijakan pengendalian inflasi daerah.",
    quoteAfterHours:
      "Ke pasar bukan cuma belanja, tapi juga validasi harga pasar secara langsung!",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
  },
  {
    id: "m-11",
    slug: "ilham-ramadhan-kembaren",
    name: "Ilham Ramadhan Kembaren",
    nickname: "Ilham",
    idBadgeNumber: "MHB-KARO-11",
    division: "Umum",
    officialRole: "Public Relations & PST Service Support",
    afterHoursTitle: "Garda Terdepan Pelayanan & Master Dokumentasi",
    university: "Universitas Islam Negeri Sumatera Utara",
    major: "Ilmu Komunikasi",
    hometown: "Kabanjahe, Karo",
    formalAvatar: "",
    candidAvatar: "",
    officialBio:
      "Membantu layanan Pelayanan Statistik Terpadu (PST), penyusunan siaran pers bulanan, dokumentasi kegiatan resmi instansi, serta pengelolaan arsip surat-menyurat digital.",
    afterHoursStory:
      "Selalu jadi juru bicara kalau ada kunjungan tamu atau wawancara mahasiswa peneliti. Punya suara khas penyiar radio kalau sedang membacakan pengumuman tim.",
    highlights: [
      "Mendampingi pelayanan konsultasi data mahasiswa & instansi di ruang PST",
      "Memproduksi konten dokumentasi video & foto kegiatan resmi BPS Karo",
      "Menyusun arsip digital kegiatan MagangHub dari minggu pertama",
    ],
    skills: ["Komunikasi Publik", "Video Editing", "Layanan PST", "Copywriting", "Arsip Digital"],
    funFacts: [
      "Bisa menghafal skrip MC acara kantor dalam 10 menit",
      "Paling rajin mengingatkan tim untuk absen pagi tepat waktu",
    ],
    quoteOfficial:
      "Pelayanan statistik yang ramah dan informatif mencerminkan wajah profesionalitas lembaga.",
    quoteAfterHours:
      "Senyum dulu ke kamera PST, baru lanjut ngerjain arsip!",
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "m-12",
    slug: "grace-natalia-perangin-angin",
    name: "Grace Natalia Perangin-angin",
    nickname: "Grace",
    idBadgeNumber: "MHB-KARO-12",
    division: "Umum",
    officialRole: "Administration, Finance & Archive Intern",
    afterHoursTitle: "Bendahara Kas Tim & Penjaga Jadwal Agenda",
    university: "Politeknik Negeri Medan",
    major: "Administrasi Bisnis",
    hometown: "Berastagi, Karo",
    formalAvatar: "",
    candidAvatar: "",
    officialBio:
      "Mendukung administrasi kepegawaian dan perlengkapan kantor, pengarsipan dokumen pertanggungjawaban kegiatan survei, serta koordinasi jadwal rapat dan agenda tim MagangHub.",
    afterHoursStory:
      "Penjaga kedamaian logistik tim: dari daftar piket konsumsi rapat sampai patungan makan siang bersama, semuanya tercatat rapi di catatan Grace tanpa selisih serupiah pun.",
    highlights: [
      "Digitalisasi indeks arsip administrasi kegiatan operasional kantor",
      "Koordinasi jadwal pembinaan rutin antara pembimbing BPS dan 12 peserta",
      "Penyusunan laporan dokumentasi akhir program MagangHub BPS Karo",
    ],
    skills: ["Administrasi Perkantoran", "Manajemen Arsip", "Excel", "Koordinasi Tim"],
    funFacts: [
      "Pengingat paling ampuh untuk deadline laporan bulanan",
      "Selalu bawa payung lipat — penyelamat tim saat hujan mendadak di Kabanjahe",
    ],
    quoteOfficial:
      "Ketertiban administrasi menopang kelancaran seluruh roda kegiatan statistik di lapangan.",
    quoteAfterHours:
      "Jangan lupa isi absen dan simpan struk, nanti Grace tagih di grup!",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
  },
];

export function getMemberBySlug(slug: string): Member | undefined {
  return members.find((m) => m.slug === slug);
}

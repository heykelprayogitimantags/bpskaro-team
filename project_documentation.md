# 📊 MagangHub BPS Kabupaten Karo — Digital Showcase & Yearbook

[![Next.js](https://img.shields.io/badge/Next.js-15+-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4+-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com/)

> **Website resmi portofolio kolaboratif dan kapsul waktu digital bagi 12 talenta peserta program MagangHub di Badan Pusat Statistik (BPS) Kabupaten Karo, Sumatera Utara.**

---

## 📖 Tentang Proyek

Proyek ini dibangun dengan dua tujuan utama:
1. **Professional Showcase:** Mendokumentasikan kontribusi nyata, proyek pengolahan data, kegiatan survei lapangan, serta profil profesional dari ke-12 anggota tim selama menjalankan masa pengabdian di BPS Kabupaten Karo.
2. **Digital Yearbook (Kapsul Waktu):** Mengabadikan momen kebersamaan, lini masa perjalanan, serta pesan dan kesan (*Wall of Wishes*) dari para pembimbing lapangan, staf BPS Kab. Karo, dan rekan tim.

---

## ✨ Fitur Utama

* **🌗 Dual-Mode Experience (`Official` vs `After-Hours`):**
  * **Official Mode:** Antarmuka korporat bersih bernuansa biru khas BPS dengan foto profil formal dan sorotan kontribusi kerja.
  * **After-Hours Mode:** Tema gelap (*dark mode*) santai dengan foto candid anggota, cerita di balik layar, serta *fun facts* masing-masing personel.
* **👥 Dynamic Squad Directory & Personal Spotlight (`/team/[slug]`):**
  * Filter anggota berdasarkan tim kerja/fungsi di BPS (Pengolahan & TI, Statistik Sosial, Statistik Produksi, Neraca & Analisis, Umum).
  * Halaman profil individual yang dapat dibagikan langsung di CV atau LinkedIn lengkap dengan *Shareable Digital ID Card*.
* **📁 Works & Statistical Output (`/works`):**
  * Studi kasus singkat mengenai proyek pengembangan sistem, visualisasi infografis, dan kegiatan pendataan yang dikerjakan tim.
* **📸 Interactive Memories & Timeline (`/memories`):**
  * Lini masa kronologis dari hari pertama penerimaan hingga akhir program, dilengkapi galeri *Bento Grid* dengan fitur *Lightbox* dan pemutar audio latar opsional.
* **🗺️ Karo Spot Check-in Map:**
  * Peta interaktif yang menandai titik-titik lokasi berkesan di Kabupaten Karo (Kantor BPS Kab. Karo di Kabanjahe, lokasi survei lapangan, hingga tempat kuliner tim).
* **✍️ Real-Time Wall of Wishes (`/wishes`):**
  * Buku tamu digital berbasis Supabase yang memungkinkan pegawai BPS maupun pengunjung meninggalkan pesan dan apresiasi secara *real-time*.
* **⌨️ Quick Command Palette (`Ctrl + K` / `Cmd + K`):**
  * Navigasi cepat ala aplikasi modern untuk mencari nama anggota, proyek, atau halaman tertentu.

---

## 🛠️ Tech Stack

| Kategori | Teknologi | Kegunaan |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) & TypeScript | Rendering cepat, SEO optimal, dan *type-safety* |
| **Styling & UI** | Tailwind CSS + Shadcn/UI | Desain responsif (*mobile-first*) & komponen konsisten |
| **Animasi** | Framer Motion & Lenis | Mikro-interaksi halus & *smooth scrolling* |
| **Database** | Supabase (PostgreSQL) | Penyimpanan data pesan *Wall of Wishes* secara *real-time* |
| **Media Storage** | Cloudinary | Optimasi & pengiriman gambar resolusi tinggi (WebP/AVIF) |
| **Deployment** | Vercel | CI/CD otomatis dari GitHub & Edge Network global |

---

## 📂 Struktur Direktori

```text
maganghub-bps-karo/
├── public/
│   ├── audio/               # File instrumen musik latar (opsional)
│   └── patterns/            # Aset vektor halus (motif Uis Karo / siluet Gunung)
├── src/
│   ├── app/
│   │   ├── (routes)/
│   │   │   ├── memories/    # Halaman lini masa & galeri foto
│   │   │   ├── team/        # Direktori 12 anggota & halaman detail [slug]
│   │   │   ├── wishes/      # Buku tamu digital (Wall of Wishes)
│   │   │   └── works/       # Portofolio proyek & hasil kerja tim
│   │   ├── api/             # Route handlers (jika diperlukan)
│   │   ├── globals.css      # Konfigurasi Tailwind & variabel tema Dual-Mode
│   │   ├── layout.tsx       # Root layout, Navbar, Footer & Theme Provider
│   │   └── page.tsx         # Halaman utama (Home)
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, ModeToggle, CommandMenu
│   │   ├── sections/        # Hero, MetricsCounter, SquadPreview, KaroMap
│   │   └── ui/              # Komponen dasar (Card, Badge, Dialog, Button)
│   ├── data/
│   │   ├── members.ts       # Data terstruktur 12 peserta MagangHub
│   │   ├── projects.ts      # Daftar proyek & output kerja
│   │   └── timeline.ts      # Data kronologi kegiatan & galeri
│   ├── lib/
│   │   ├── supabase.ts      # Konfigurasi klien Supabase
│   │   └── utils.ts         # Fungsi bantuan (helper functions)
│   └── types/
│       └── index.ts         # Definisi antarmuka TypeScript
├── .env.example             # Template variabel lingkungan
├── next.config.ts           # Konfigurasi Next.js & domain gambar Cloudinary
├── package.json
└── README.md
```

---

## 🚀 Panduan Instalasi & Pengembangan Lokal

Ikuti langkah-langkah berikut untuk menjalankan proyek ini di komputer lokal Anda:

### 1. Prasyarat
Pastikan Anda telah menginstal:
* **Node.js** versi 18.17 atau lebih baru
* **Git**
* Package manager (**npm**, **pnpm**, atau **yarn**)

### 2. Clone Repositori
```bash
git clone https://github.com/username-anda/maganghub-bps-karo.git
cd maganghub-bps-karo
```

### 3. Instal Dependensi
```bash
npm install
# atau
pnpm install
```

### 4. Konfigurasi Environment Variables
Salin file `.env.example` menjadi `.env.local` dan lengkapi kredensial dari dashboard Supabase serta Cloudinary Anda:
```bash
cp .env.example .env.local
```

Isi file `.env.local`:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key

# Cloudinary Configuration (Opsional jika menggunakan URL langsung)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
```

### 5. Setup Tabel Database (Supabase)
Jalankan query SQL berikut pada **SQL Editor** di dashboard Supabase untuk menyiapkan tabel *Wall of Wishes*:
```sql
create table wishes (
  id uuid default gen_random_uuid() primary key,
  sender_name text not null,
  role_or_division text not null,
  message text not null,
  is_approved boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Mengaktifkan Row Level Security (RLS)
alter table wishes enable row level security;

-- Mengizinkan publik membaca pesan yang disetujui
create policy "Public can read approved wishes"
  on wishes for select
  using (is_approved = true);

-- Mengizinkan publik mengirim pesan baru
create policy "Public can insert wishes"
  on wishes for insert
  with check (true);
```

### 6. Jalankan Server Pengembangan
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser untuk melihat hasilnya.

---

## 🤝 Panduan Kontribusi Tim (12 Anggota)

Bagi anggota tim yang ingin memperbarui biodata, kutipan, atau foto masing-masing:
1. Buat *branch* baru dari `main` dengan format `feat/profil-nama-anda`.
2. Buka file `src/data/members.ts` dan perbarui objek data sesuai `slug` Anda.
3. Pastikan URL foto formal dan candid menggunakan tautan gambar yang sudah dioptimasi.
4. Lakukan *commit* dan buat **Pull Request (PR)** untuk ditinjau oleh *Lead Developer*.

---

## 🌐 Deployment ke Vercel

1. Push kode repositori ke **GitHub**.
2. Masuk ke dashboard [Vercel](https://vercel.com/) dan klik **Add New Project**.
3. Pilih repositori `maganghub-bps-karo`.
4. Masukkan seluruh variabel dari `.env.local` ke bagian **Environment Variables** di pengaturan Vercel.
5. Klik **Deploy**. Setiap *push* ke branch `main` setelahnya akan otomatis memperbarui situs produksi.

---

## 📄 Lisensi & Kredit

Dikembangkan dengan penuh dedikasi oleh **Tim MagangHub BPS Kabupaten Karo**.  
Hak cipta dokumentasi kegiatan dan identitas instansi sepenuhnya menghormati pedoman **Badan Pusat Statistik (BPS) Kabupaten Karo**.
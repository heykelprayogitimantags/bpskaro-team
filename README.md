# MagangHub BPS Kabupaten Karo — Digital Showcase & Yearbook

Website resmi portofolio kolaboratif dan kapsul waktu digital bagi 12 talenta peserta program MagangHub di Badan Pusat Statistik (BPS) Kabupaten Karo, Sumatera Utara.

## Fitur Utama

- **Dual-Mode Experience (`Official` vs `After-Hours`)** dengan persistensi tema
- **Dynamic Squad Directory & Personal Spotlight (`/team` & `/team/[slug]`)** lengkap dengan **Shareable Digital ID Card**
- **Works & Statistical Output (`/works`)** dengan studi kasus interaktif
- **Interactive Memories & Timeline (`/memories`)** dengan lini masa kronologis, galeri Bento Grid, Lightbox, serta pemutar audio latar opsional
- **Karo Spot Check-in Map** di halaman beranda
- **Real-Time Wall of Wishes (`/wishes`)** siap terhubung ke Supabase (dengan mode preview lokal otomatis jika kredensial `.env.local` belum diisi)
- **Quick Command Palette (`Ctrl + K` / `Cmd + K`)** untuk pencarian instan

## Menjalankan di Lokal

1. Instal dependensi:
   ```bash
   npm install
   ```
2. Salin `.env.example` menjadi `.env.local` dan lengkapi kredensial Supabase / Cloudinary (opsional saat pengembangan awal).
3. Jalankan SQL pada [supabase/schema.sql](supabase/schema.sql) di SQL Editor Supabase.
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:3000`.

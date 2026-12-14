-- Setup Tabel Database Wall of Wishes (Supabase SQL Editor)
create table if not exists wishes (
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
drop policy if exists "Public can read approved wishes" on wishes;
create policy "Public can read approved wishes"
  on wishes for select
  using (is_approved = true);

-- Mengizinkan publik mengirim pesan baru
drop policy if exists "Public can insert wishes" on wishes;
create policy "Public can insert wishes"
  on wishes for insert
  with check (true);

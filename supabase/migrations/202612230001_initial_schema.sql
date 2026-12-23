create extension if not exists pgcrypto;

create type public.host_status as enum ('menunggu_verifikasi', 'aktif', 'nonaktif');
create type public.experience_status as enum ('draft', 'aktif', 'arsip');
create type public.booking_status as enum ('menunggu_konfirmasi', 'menunggu_pembayaran', 'terkonfirmasi', 'selesai', 'ditolak', 'dibatalkan');
create type public.payout_status as enum ('belum_dibayar', 'dibayar');

create table public.villages (
  id uuid primary key default gen_random_uuid(), name text not null, district text not null,
  province text not null, maps_url text, created_at timestamptz not null default now()
);
create table public.hosts (
  id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete set null,
  village_id uuid not null references public.villages(id), name text not null, bio text not null default '',
  skills text[] not null default '{}', languages text[] not null default '{}', phone text not null,
  photo_url text, status public.host_status not null default 'menunggu_verifikasi', created_at timestamptz not null default now()
);
create table public.experiences (
  id uuid primary key default gen_random_uuid(), host_id uuid not null references public.hosts(id) on delete cascade,
  title text not null, slug text not null unique, category text not null, description text not null,
  learn text[] not null default '{}', take_home text[] not null default '{}', price integer not null check (price > 0),
  duration_hours numeric(3,1) not null check (duration_hours between 2 and 4), meeting_point text not null,
  status public.experience_status not null default 'draft', created_at timestamptz not null default now()
);
create table public.experience_photos (
  id uuid primary key default gen_random_uuid(), experience_id uuid not null references public.experiences(id) on delete cascade,
  url text not null, "order" integer not null default 0 check ("order" >= 0)
);
create table public.slots (
  id uuid primary key default gen_random_uuid(), experience_id uuid not null references public.experiences(id) on delete cascade,
  starts_at timestamptz not null, quota integer not null check (quota > 0), booked_pax integer not null default 0 check (booked_pax >= 0 and booked_pax <= quota),
  is_blocked boolean not null default false, created_at timestamptz not null default now()
);
create table public.bookings (
  id uuid primary key default gen_random_uuid(), code text not null unique default ('DM-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  token text not null unique default encode(gen_random_bytes(24), 'hex'), slot_id uuid not null references public.slots(id),
  guest_name text not null, guest_phone text not null, pax integer not null check (pax > 0), unit_price integer not null check (unit_price > 0),
  total integer not null check (total = unit_price * pax), commission integer not null check (commission = round(total * 0.10)),
  status public.booking_status not null default 'menunggu_konfirmasi', proof_url text, created_at timestamptz not null default now()
);
create table public.payouts (
  id uuid primary key default gen_random_uuid(), booking_id uuid not null unique references public.bookings(id) on delete cascade,
  amount integer not null check (amount >= 0), status public.payout_status not null default 'belum_dibayar', paid_at timestamptz
);

create index experiences_host_id_idx on public.experiences(host_id);
create index experiences_status_idx on public.experiences(status);
create index slots_experience_starts_at_idx on public.slots(experience_id, starts_at);
create index bookings_slot_id_idx on public.bookings(slot_id);
create index bookings_status_idx on public.bookings(status);

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public
as $$ select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false) $$;

create or replace function public.create_booking(p_slot_id uuid, p_guest_name text, p_guest_phone text, p_pax integer)
returns public.bookings language plpgsql security definer set search_path = public
as $$
declare v_slot public.slots; v_price integer; v_booking public.bookings;
begin
  if p_pax is null or p_pax <= 0 then raise exception 'Jumlah peserta tidak valid'; end if;
  select s.* into v_slot from public.slots s where s.id = p_slot_id for update;
  if not found or v_slot.is_blocked then raise exception 'Slot tidak tersedia'; end if;
  select e.price into v_price from public.experiences e where e.id = v_slot.experience_id and e.status = 'aktif';
  if v_price is null or v_slot.booked_pax + p_pax > v_slot.quota then raise exception 'Kuota slot tidak mencukupi'; end if;
  update public.slots set booked_pax = booked_pax + p_pax where id = p_slot_id;
  insert into public.bookings (slot_id, guest_name, guest_phone, pax, unit_price, total, commission)
  values (p_slot_id, trim(p_guest_name), trim(p_guest_phone), p_pax, v_price, v_price * p_pax, round(v_price * p_pax * 0.10))
  returning * into v_booking;
  return v_booking;
end;
$$;
revoke all on function public.create_booking(uuid, text, text, integer) from public;
grant execute on function public.create_booking(uuid, text, text, integer) to anon, authenticated;

alter table public.villages enable row level security;
alter table public.hosts enable row level security;
alter table public.experiences enable row level security;
alter table public.experience_photos enable row level security;
alter table public.slots enable row level security;
alter table public.bookings enable row level security;
alter table public.payouts enable row level security;

create policy "Desa dapat dilihat publik" on public.villages for select using (true);
create policy "Host aktif dapat dilihat publik" on public.hosts for select using (status = 'aktif' or public.is_admin());
create policy "Pengalaman aktif dapat dilihat publik" on public.experiences for select using (status = 'aktif' or public.is_admin() or exists (select 1 from public.hosts h where h.id = host_id and h.user_id = auth.uid()));
create policy "Foto pengalaman dapat dilihat publik" on public.experience_photos for select using (exists (select 1 from public.experiences e where e.id = experience_id and (e.status = 'aktif' or public.is_admin() or exists (select 1 from public.hosts h where h.id = e.host_id and h.user_id = auth.uid()))));
create policy "Slot pengalaman dapat dilihat publik" on public.slots for select using (exists (select 1 from public.experiences e where e.id = experience_id and (e.status = 'aktif' or public.is_admin() or exists (select 1 from public.hosts h where h.id = e.host_id and h.user_id = auth.uid()))));
create policy "Host membaca profil sendiri" on public.hosts for select using (user_id = auth.uid() or public.is_admin());
create policy "Host mengubah profil sendiri" on public.hosts for update using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "Host mengelola pengalaman sendiri" on public.experiences for all using (exists (select 1 from public.hosts h where h.id = host_id and h.user_id = auth.uid()) or public.is_admin()) with check (exists (select 1 from public.hosts h where h.id = host_id and h.user_id = auth.uid()) or public.is_admin());
create policy "Host mengelola foto sendiri" on public.experience_photos for all using (exists (select 1 from public.experiences e join public.hosts h on h.id = e.host_id where e.id = experience_id and h.user_id = auth.uid()) or public.is_admin()) with check (exists (select 1 from public.experiences e join public.hosts h on h.id = e.host_id where e.id = experience_id and h.user_id = auth.uid()) or public.is_admin());
create policy "Host mengelola slot sendiri" on public.slots for all using (exists (select 1 from public.experiences e join public.hosts h on h.id = e.host_id where e.id = experience_id and h.user_id = auth.uid()) or public.is_admin()) with check (exists (select 1 from public.experiences e join public.hosts h on h.id = e.host_id where e.id = experience_id and h.user_id = auth.uid()) or public.is_admin());
create policy "Host membaca booking pengalamannya" on public.bookings for select using (exists (select 1 from public.slots s join public.experiences e on e.id = s.experience_id join public.hosts h on h.id = e.host_id where s.id = slot_id and h.user_id = auth.uid()) or public.is_admin());
create policy "Host memperbarui status booking pengalamannya" on public.bookings for update using (exists (select 1 from public.slots s join public.experiences e on e.id = s.experience_id join public.hosts h on h.id = e.host_id where s.id = slot_id and h.user_id = auth.uid()) or public.is_admin()) with check (exists (select 1 from public.slots s join public.experiences e on e.id = s.experience_id join public.hosts h on h.id = e.host_id where s.id = slot_id and h.user_id = auth.uid()) or public.is_admin());
create policy "Admin mengelola desa" on public.villages for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin mengelola host" on public.hosts for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin mengelola payout" on public.payouts for all using (public.is_admin()) with check (public.is_admin());

insert into public.villages (id, name, district, province, maps_url) values ('00000000-0000-0000-0000-000000000001', 'Desa Contoh Sukamaju', 'Kabupaten Contoh', 'Jawa Barat', 'https://maps.google.com/?q=Desa+Contoh+Sukamaju');
insert into public.hosts (id, village_id, name, bio, skills, languages, phone, status) values ('00000000-0000-0000-0000-000000000011', '00000000-0000-0000-0000-000000000001', 'Ibu Sari (Contoh)', 'Perajin batik dan pengajar dari Desa Contoh.', '{Membatik,Pewarnaan alami}', '{Indonesia,Sunda}', '6281234567890', 'aktif');
insert into public.experiences (id, host_id, title, slug, category, description, learn, take_home, price, duration_hours, meeting_point, status) values ('00000000-0000-0000-0000-000000000021', '00000000-0000-0000-0000-000000000011', 'Belajar Membatik (Contoh)', 'belajar-membatik-contoh', 'Seni & Budaya', 'Pengalaman singkat mengenal motif batik dan membuat karya kecil bersama perajin lokal.', '{Mengenal motif batik,Memakai canting dasar}', '{Kain batik karya sendiri}', 50000, 2, 'Rumah Batik Ibu Sari, Desa Contoh Sukamaju', 'aktif');
insert into public.experience_photos (experience_id, url, "order") values ('00000000-0000-0000-0000-000000000021', '/contoh-batik.svg', 0);
insert into public.slots (experience_id, starts_at, quota) values ('00000000-0000-0000-0000-000000000021', '2027-01-10 08:00:00+07', 8), ('00000000-0000-0000-0000-000000000021', '2027-01-10 13:00:00+07', 8);

-- Fitur tambahan traveler: benefit, add-on durasi, ulasan, dan batas tiga foto.
alter table public.experiences
  add column if not exists benefits text[] not null default '{}',
  add column if not exists extra_hour_price integer not null default 0 check (extra_hour_price >= 0);

alter table public.bookings
  add column if not exists user_id uuid references auth.users(id) on delete set null,
  add column if not exists extra_hours integer not null default 0 check (extra_hours between 0 and 2),
  add column if not exists extra_fee integer not null default 0 check (extra_fee >= 0);

update public.experiences set extra_hour_price = 25000,
  benefits = array['Bertemu host lokal', 'Kelompok kecil', 'Membawa pulang karya atau cerita']
where status = 'aktif' and extra_hour_price = 0;

create table if not exists public.experience_reviews (
  id uuid primary key default gen_random_uuid(),
  experience_id uuid not null references public.experiences(id) on delete cascade,
  booking_id uuid not null unique references public.bookings(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  guest_name text not null,
  rating integer not null check (rating between 1 and 5),
  review text not null check (char_length(review) between 5 and 500),
  status text not null default 'published' check (status in ('published', 'hidden')),
  created_at timestamptz not null default now()
);

create or replace function public.limit_experience_photos() returns trigger language plpgsql as $$
begin
  if (select count(*) from public.experience_photos where experience_id = new.experience_id and id <> coalesce(new.id, '00000000-0000-0000-0000-000000000000'::uuid)) >= 3 then
    raise exception 'Maksimal 3 foto per pengalaman';
  end if;
  return new;
end;
$$;
drop trigger if exists experience_photos_max_three on public.experience_photos;
create trigger experience_photos_max_three before insert or update on public.experience_photos for each row execute function public.limit_experience_photos();

alter table public.experience_reviews enable row level security;
create policy "Wisatawan membaca booking sendiri" on public.bookings for select to authenticated using (user_id = auth.uid());
create policy "Ulasan terbit dapat dilihat publik" on public.experience_reviews for select using (status = 'published' or user_id = auth.uid() or public.is_admin());
create policy "Wisatawan dapat menulis ulasan booking selesai" on public.experience_reviews for insert to authenticated with check (user_id = auth.uid());
create policy "Admin mengelola ulasan" on public.experience_reviews for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop function if exists public.create_booking(uuid, text, text, integer);
create or replace function public.create_booking(p_slot_id uuid, p_guest_name text, p_guest_phone text, p_pax integer, p_extra_hours integer default 0)
returns public.bookings language plpgsql security definer set search_path = public
as $$
declare v_slot public.slots; v_price integer; v_extra_price integer; v_total integer; v_booking public.bookings;
begin
  if p_pax is null or p_pax <= 0 or p_extra_hours is null or p_extra_hours not between 0 and 2 then raise exception 'Data booking tidak valid'; end if;
  select s.* into v_slot from public.slots s where s.id = p_slot_id for update;
  if not found or v_slot.is_blocked then raise exception 'Slot tidak tersedia'; end if;
  select e.price, e.extra_hour_price into v_price, v_extra_price from public.experiences e where e.id = v_slot.experience_id and e.status = 'aktif';
  if v_price is null or v_slot.booked_pax + p_pax > v_slot.quota then raise exception 'Kuota slot tidak mencukupi'; end if;
  v_total := (v_price + (v_extra_price * p_extra_hours)) * p_pax;
  update public.slots set booked_pax = booked_pax + p_pax where id = p_slot_id;
  insert into public.bookings (user_id, slot_id, guest_name, guest_phone, pax, unit_price, total, commission, extra_hours, extra_fee)
  values (auth.uid(), p_slot_id, trim(p_guest_name), trim(p_guest_phone), p_pax, v_price, v_total, round(v_total * 0.10), p_extra_hours, v_extra_price * p_extra_hours * p_pax)
  returning * into v_booking;
  return v_booking;
end;
$$;
revoke all on function public.create_booking(uuid, text, text, integer, integer) from public;
grant execute on function public.create_booking(uuid, text, text, integer, integer) to authenticated;

drop function if exists public.get_booking_status(text);
create or replace function public.get_booking_status(p_token text)
returns table (code text, status public.booking_status, guest_name text, pax integer, unit_price integer, total integer, commission integer, created_at timestamptz, experience_title text, host_name text, host_phone text, starts_at timestamptz, payment_status text, payment_qr_url text, experience_id uuid, extra_hours integer, extra_fee integer)
language sql stable security definer set search_path = public
as $$
  select b.code, b.status, b.guest_name, b.pax, b.unit_price, b.total, b.commission, b.created_at, e.title, h.name, h.phone, s.starts_at, b.payment_status, b.payment_qr_url, e.id, b.extra_hours, b.extra_fee
  from public.bookings b join public.slots s on s.id = b.slot_id join public.experiences e on e.id = s.experience_id join public.hosts h on h.id = e.host_id
  where b.token = p_token limit 1;
$$;

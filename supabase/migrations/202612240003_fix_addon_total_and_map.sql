-- Total booking sekarang mencakup biaya tambahan durasi.
alter table public.bookings drop constraint if exists bookings_check;
alter table public.bookings drop constraint if exists bookings_total_check;
alter table public.bookings add constraint bookings_total_check check (total = (unit_price * pax) + extra_fee);

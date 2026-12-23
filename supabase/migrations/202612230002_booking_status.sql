create or replace function public.get_booking_status(p_token text)
returns table (
  code text, status public.booking_status, guest_name text, pax integer, unit_price integer,
  total integer, commission integer, created_at timestamptz, experience_title text,
  host_name text, host_phone text, starts_at timestamptz
)
language sql stable security definer set search_path = public
as $$
  select b.code, b.status, b.guest_name, b.pax, b.unit_price, b.total, b.commission, b.created_at,
    e.title, h.name, h.phone, s.starts_at
  from public.bookings b
  join public.slots s on s.id = b.slot_id
  join public.experiences e on e.id = s.experience_id
  join public.hosts h on h.id = e.host_id
  where b.token = p_token
  limit 1;
$$;

revoke all on function public.get_booking_status(text) from public;
grant execute on function public.get_booking_status(text) to anon, authenticated;

create or replace function public.release_booking_quota()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if old.status not in ('ditolak', 'dibatalkan') and new.status in ('ditolak', 'dibatalkan') then
    update public.slots set booked_pax = greatest(0, booked_pax - old.pax) where id = old.slot_id;
  end if;
  return new;
end;
$$;

drop trigger if exists bookings_release_quota on public.bookings;
create trigger bookings_release_quota
after update of status on public.bookings
for each row execute function public.release_booking_quota();

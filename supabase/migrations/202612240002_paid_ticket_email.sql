alter table public.bookings add column if not exists guest_email text;

drop function if exists public.create_booking(uuid, text, text, integer, integer);
create or replace function public.create_booking(p_slot_id uuid, p_guest_name text, p_guest_phone text, p_pax integer, p_extra_hours integer default 0, p_guest_email text default null)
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
  insert into public.bookings (user_id, guest_email, slot_id, guest_name, guest_phone, pax, unit_price, total, commission, extra_hours, extra_fee)
  values (auth.uid(), nullif(trim(p_guest_email), ''), p_slot_id, trim(p_guest_name), trim(p_guest_phone), p_pax, v_price, v_total, round(v_total * 0.10), p_extra_hours, v_extra_price * p_extra_hours * p_pax)
  returning * into v_booking;
  return v_booking;
end;
$$;
revoke all on function public.create_booking(uuid, text, text, integer, integer, text) from public;
grant execute on function public.create_booking(uuid, text, text, integer, integer, text) to authenticated;

create or replace function public.get_paid_booking_email(p_order_id text)
returns table (token text, email text, code text, experience_title text, starts_at timestamptz, pax integer, total integer, host_phone text)
language sql stable security definer set search_path = public
as $$
  select b.token, b.guest_email, b.code, e.title, s.starts_at, b.pax, b.total, h.phone
  from public.bookings b join public.slots s on s.id = b.slot_id join public.experiences e on e.id = s.experience_id join public.hosts h on h.id = e.host_id
  where b.payment_order_id = p_order_id and b.payment_status = 'paid' limit 1;
$$;
revoke all on function public.get_paid_booking_email(text) from public;
grant execute on function public.get_paid_booking_email(text) to anon, authenticated;

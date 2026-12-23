alter table public.bookings
  add column if not exists payment_order_id text unique,
  add column if not exists payment_qr_url text,
  add column if not exists payment_status text not null default 'belum_dibayar';

create or replace function public.set_booking_payment(p_token text, p_order_id text, p_qr_url text)
returns void language plpgsql security definer set search_path = public
as $$
begin
  update public.bookings
  set payment_order_id = p_order_id, payment_qr_url = p_qr_url,
      payment_status = 'menunggu_pembayaran', status = 'menunggu_pembayaran'
  where token = p_token;
end;
$$;

create or replace function public.mark_booking_payment(p_order_id text, p_status text)
returns void language plpgsql security definer set search_path = public
as $$
begin
  update public.bookings
  set payment_status = lower(p_status),
      status = case when upper(p_status) = 'PAID' then 'terkonfirmasi'::public.booking_status
                    when upper(p_status) in ('EXPIRED', 'FAILED', 'REFUND') then 'dibatalkan'::public.booking_status
                    else status end
  where payment_order_id = p_order_id;
end;
$$;

drop function if exists public.get_booking_status(text);
create function public.get_booking_status(p_token text)
returns table (
  code text, status public.booking_status, guest_name text, pax integer, unit_price integer,
  total integer, commission integer, created_at timestamptz, experience_title text,
  host_name text, host_phone text, starts_at timestamptz, payment_status text, payment_qr_url text
)
language sql stable security definer set search_path = public
as $$
  select b.code, b.status, b.guest_name, b.pax, b.unit_price, b.total, b.commission, b.created_at,
    e.title, h.name, h.phone, s.starts_at, b.payment_status, b.payment_qr_url
  from public.bookings b
  join public.slots s on s.id = b.slot_id
  join public.experiences e on e.id = s.experience_id
  join public.hosts h on h.id = e.host_id
  where b.token = p_token
  limit 1;
$$;

revoke all on function public.set_booking_payment(text, text, text) from public;
revoke all on function public.mark_booking_payment(text, text) from public;
revoke all on function public.get_booking_status(text) from public;
grant execute on function public.set_booking_payment(text, text, text) to anon, authenticated;
grant execute on function public.mark_booking_payment(text, text) to anon, authenticated;
grant execute on function public.get_booking_status(text) to anon, authenticated;

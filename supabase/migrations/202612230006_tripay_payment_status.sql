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

revoke all on function public.mark_booking_payment(text, text) from public;
grant execute on function public.mark_booking_payment(text, text) to anon, authenticated;

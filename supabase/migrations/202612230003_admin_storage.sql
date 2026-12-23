insert into storage.buckets (id, name, public)
values ('payment-proofs', 'payment-proofs', false)
on conflict (id) do nothing;

create policy "Admin dapat mengunggah bukti pembayaran"
on storage.objects for insert to authenticated
with check (bucket_id = 'payment-proofs' and public.is_admin());

create policy "Admin dapat membaca bukti pembayaran"
on storage.objects for select to authenticated
using (bucket_id = 'payment-proofs' and public.is_admin());

create policy "Admin dapat menghapus bukti pembayaran"
on storage.objects for delete to authenticated
using (bucket_id = 'payment-proofs' and public.is_admin());

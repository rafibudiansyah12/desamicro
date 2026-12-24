# Deployment DESAMICRO

## 1. Supabase

Jalankan file SQL berikut di Supabase SQL Editor secara berurutan:

1. `supabase/migrations/202612230001_initial_schema.sql`
2. `supabase/migrations/202612230002_booking_status.sql`
3. `supabase/migrations/202612230003_admin_storage.sql`
4. `supabase/migrations/202612230004_sample_experiences.sql`
5. `supabase/migrations/202612230005_midtrans_payment.sql`
6. `supabase/migrations/202612230006_tripay_payment_status.sql`
7. `supabase/migrations/202612240001_traveler_features.sql`
8. `supabase/migrations/202612240002_paid_ticket_email.sql`
9. `supabase/migrations/202612240003_fix_addon_total_and_map.sql`
10. `supabase/migrations/202612240004_remove_dummy_data.sql`
11. `supabase/migrations/202612240005_seed_demo_data.sql`
12. `supabase/migrations/202612240006_two_hosts_eight_experiences.sql`

Setelah selesai, pastikan tabel `villages`, `hosts`, `experiences`, `experience_photos`, `slots`, `bookings`, dan `payouts` sudah tersedia.

## 2. Environment Vercel

Tambahkan environment variables berikut pada Project Settings → Environment Variables:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
TRIPAY_API_KEY
TRIPAY_PRIVATE_KEY
TRIPAY_MERCHANT_CODE
TRIPAY_PAYMENT_METHOD=QRIS2
TRIPAY_IS_PRODUCTION=false
RESEND_API_KEY              # opsional, untuk email tiket
RESEND_FROM_EMAIL           # opsional, alamat pengirim terverifikasi
```

Gunakan nilai yang sama dengan `.env.local`. Jangan menambahkan `SUPABASE_SECRET_KEY` atau service-role key ke client atau repository.

## 3. Akun admin

Buat user melalui Supabase Auth, lalu beri role admin melalui SQL Editor:

```sql
update auth.users
set raw_app_meta_data =
  coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'email-admin-anda@example.com';
```

## 4. Google Login

Aktifkan Google pada Supabase Authentication → Providers. Tambahkan redirect URL berikut pada Authentication → URL Configuration:

```text
http://localhost:3000/auth/callback
https://alamat-vercel-anda.vercel.app/auth/callback
```

Pada Google Cloud OAuth, gunakan callback URI dari Supabase:

```text
https://PROJECT-REF.supabase.co/auth/v1/callback
```

## 5. Tripay QRIS

Atur Callback URL di Tripay Sandbox ke:

```text
https://alamat-vercel-anda.vercel.app/api/payments/tripay
```

Gunakan credential Sandbox Tripay untuk testing dan ubah `TRIPAY_IS_PRODUCTION` menjadi `true` saat sudah production. Migration kelima menyimpan QRIS dan status pembayaran. Tiket QR masuk hanya aktif setelah callback Tripay mengirim status `PAID`.

## 6. Deploy

Hubungkan repository ke Vercel, pilih framework Next.js, lalu deploy. Setelah deploy, cek:

- `/`
- `/pengalaman`
- login host di `/login`
- login admin di `/login`
- pembuatan booking dan halaman `/booking/[token]`


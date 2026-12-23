# Deployment DESAMICRO

## 1. Supabase

Jalankan file SQL berikut di Supabase SQL Editor secara berurutan:

1. `supabase/migrations/202612230001_initial_schema.sql`
2. `supabase/migrations/202612230002_booking_status.sql`
3. `supabase/migrations/202612230003_admin_storage.sql`
4. `supabase/migrations/202612230004_sample_experiences.sql`

Setelah selesai, pastikan tabel `villages`, `hosts`, `experiences`, `experience_photos`, `slots`, `bookings`, dan `payouts` sudah tersedia.

## 2. Environment Vercel

Tambahkan environment variables berikut pada Project Settings → Environment Variables:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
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

## 4. Deploy

Hubungkan repository ke Vercel, pilih framework Next.js, lalu deploy. Setelah deploy, cek:

- `/`
- `/pengalaman`
- login host di `/login`
- login admin di `/login`
- pembuatan booking dan halaman `/booking/[token]`


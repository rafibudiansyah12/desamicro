# PRD — DESAMICRO (MVP)

Platform booking pengalaman wisata hyper-local berdurasi 2–4 jam di desa.
Tema PKM: Pelestarian Seni Budaya dan Peningkatan Ekonomi Kreatif.

## 1. Latar Belakang dan Tujuan

Platform wisata umumnya berfokus pada penginapan dan tiket objek wisata besar. DESAMICRO menjual **pengalaman mikro** berbasis skill-sharing dan budaya, misalnya belajar membatik 2 jam (Rp50.000) atau panen kopi pagi hari (Rp30.000).

Tujuan:
- Memberi warga desa (host) pendapatan langsung.
- Melestarikan kearifan lokal lewat pengalaman yang bisa dipesan.
- Menguji model Community-Based Tourism dengan komisi per booking.

Status: rencana / pilot. Jangan menampilkan klaim sudah beroperasi atau data statistik karangan. Data contoh wajib diberi label "Contoh".

## 2. Pengguna

| Peran | Kebutuhan utama |
|---|---|
| Wisatawan (tanpa akun) | Mencari pengalaman, melihat jadwal, memesan lewat HP |
| Host Desa | Mengelola pengalaman, slot, dan booking dengan antarmuka sederhana |
| Admin | Verifikasi host, cek pembayaran, rekap komisi dan payout |

## 3. Ruang Lingkup MVP

**Masuk:** katalog, profil host, kalender slot, booking via WhatsApp, instruksi pembayaran manual, dashboard host, dashboard admin.

**Tidak masuk (roadmap):** payment gateway, aplikasi mobile, paket bundling, voucher, loyalitas, chatbot, reminder otomatis, ulasan dan rating, multi-bahasa, peta interaktif, modul pelatihan, dashboard dampak sosial.

## 4. Kebutuhan Fungsional

### 4.1 Wisatawan
- **Beranda:** pencarian (kata kunci, desa) serta filter kategori, durasi, harga, lokasi.
- **Katalog:** kartu berisi foto, judul, harga, durasi, host, desa.
- **Detail pengalaman:** deskripsi, yang dipelajari, yang didapat, galeri, titik kumpul (tautan Google Maps), slot tersedia.
- **Profil host:** bio, keahlian, bahasa, daftar pengalaman.
- **Booking:** pilih tanggal dan slot, jumlah peserta, nama, nomor WhatsApp. Sistem menyimpan booking, membuat kode booking, lalu membuka `wa.me/<nomor host>` berisi pesan terformat.
- **Status booking:** halaman cek status lewat tautan berisi token acak.

### 4.2 Host
- Edit profil (bio, foto, keahlian, bahasa).
- Tambah, ubah, arsipkan pengalaman (judul, deskripsi, harga, durasi 2–4 jam, kapasitas, foto).
- Atur slot (tanggal, jam, kuota) dan blokir tanggal.
- Terima, tolak, atau jadwalkan ulang booking; tandai selesai.
- Rekap pendapatan per bulan dan status payout.

### 4.3 Admin
- Buat akun dan verifikasi host; kelola data desa.
- Verifikasi bukti pembayaran.
- Tandai payout ke host.
- Rekap booking, pendapatan, komisi, host aktif, desa aktif.

## 5. Aturan Bisnis

1. Komisi platform 10% per booking. Ilustrasi: Rp50.000 → komisi Rp5.000, host menerima Rp45.000.
2. Harga dan komisi disalin ke data booking saat dibuat, supaya perubahan harga tidak mengubah transaksi lama.
3. Alur status: `menunggu_konfirmasi` → `menunggu_pembayaran` → `terkonfirmasi` → `selesai`. Alternatif: `ditolak`, `dibatalkan`.
4. Kuota ditahan sejak booking dibuat dan dilepas jika ditolak atau dibatalkan.
5. Pengecekan kuota dilakukan dalam satu transaksi database agar tidak overbooking.
6. Status slot: tersedia, hampir penuh (sisa 1–2), penuh.
7. Wisatawan membayar ke rekening/QRIS platform, mengunggah bukti, lalu admin memverifikasi.

## 6. Rekomendasi Teknis

- **Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Supabase (Postgres, Auth, Storage), deploy di Vercel.
- **WhatsApp:** MVP memakai tautan `wa.me` (tanpa biaya). Pesan tetap harus dikirim manual oleh pengguna. Notifikasi dan reminder otomatis butuh WhatsApp Business API di tahap lanjut.
- **Login:** email dan password untuk host dan admin, akun host dibuat admin. OTP nomor HP menyusul karena butuh layanan pengirim berbayar.

### Model Data

| Tabel | Kolom utama |
|---|---|
| villages | id, name, district, province, maps_url |
| hosts | id, user_id, village_id, name, bio, skills, languages, phone, photo_url, status |
| experiences | id, host_id, title, slug, category, description, learn, take_home, price, duration_hours, meeting_point, status |
| experience_photos | id, experience_id, url, order |
| slots | id, experience_id, starts_at, quota, is_blocked |
| bookings | id, code, token, slot_id, guest_name, guest_phone, pax, unit_price, total, commission, status, proof_url, created_at |
| payouts | id, booking_id, amount, status, paid_at |

### Halaman

- Publik: `/`, `/pengalaman`, `/pengalaman/[slug]`, `/host/[id]`, `/booking/[token]`
- Host: `/host-panel`, `/host-panel/pengalaman`, `/host-panel/jadwal`, `/host-panel/booking`, `/host-panel/pendapatan`
- Admin: `/admin`, `/admin/host`, `/admin/transaksi`, `/admin/laporan`

## 7. Kebutuhan Non-Fungsional

- Mobile-first; nyaman dipakai di layar 360 px.
- Bahasa Indonesia yang sederhana, tombol besar untuk host.
- Row Level Security: host hanya melihat datanya sendiri; data wisatawan dan bukti bayar tidak bisa diakses publik.
- Validasi input di server dan pembatasan spam pada form booking.
- Halaman pengalaman punya judul dan meta description untuk SEO.

## 8. Desain

- Warna: sage `#87977A`, forest `#344C3A`, cream `#F5F0E6`, beige `#DCCDB7`, dark brown `#514538`.
- Font: DM Serif Display (judul), Poppins (isi).
- Nuansa hangat, natural, foto besar.

## 9. Tahapan Pengerjaan

| Tahap | Isi | Selesai jika |
|---|---|---|
| 1 | Setup, skema database, RLS, data contoh | Migrasi jalan, data contoh tampil |
| 2 | Beranda, katalog, detail, profil host | Filter berfungsi dan rapi di HP |
| 3 | Slot, form booking, tautan WhatsApp | Booking tersimpan dan kuota tidak bisa terlampaui |
| 4 | Login dan dashboard host | Host bisa kelola pengalaman, slot, booking |
| 5 | Dashboard admin, pembayaran, payout | Komisi 10% terhitung benar di rekap |
| 6 | Uji alur penuh dan deploy | Alur booking sampai selesai lolos uji |

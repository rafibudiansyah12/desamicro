# PRD DESAMICRO — Versi Fitur Terkini

## 1. Ringkasan Produk

DESAMICRO adalah platform digital yang mempertemukan wisatawan dengan masyarakat desa melalui pengalaman lokal berdurasi 2–4 jam.

Platform ini tidak hanya menjual tiket tempat wisata, tetapi menawarkan aktivitas langsung bersama warga, seperti membatik, belajar kopi, membuat kerajinan, dan mengenal budaya lokal.

## 2. Nilai Utama

- **Discover**: wisatawan menemukan pengalaman lokal yang unik.
- **Connect**: wisatawan terhubung langsung dengan host atau penyedia aktivitas dari masyarakat desa.
- **Experience**: wisatawan mengikuti kegiatan dan mengenal budaya lokal secara langsung.

## 3. Tujuan Produk

- Membantu wisatawan menemukan aktivitas lokal dengan mudah.
- Membuka peluang pendapatan tambahan bagi masyarakat desa.
- Mempromosikan keterampilan, seni, dan budaya lokal.
- Menyediakan proses booking dan pembayaran yang lebih terstruktur.
- Membangun model Community-Based Tourism berbasis komisi transaksi.

## 4. Pengguna dan Hak Akses

### Wisatawan

Wisatawan dapat mencari pengalaman, melihat detail aktivitas, memilih jadwal, melakukan booking, membayar melalui QRIS, menerima tiket digital, menghubungi host, serta memberikan rating dan ulasan setelah pengalaman selesai.

### Host Desa

Host dapat mengelola profil, pengalaman, harga, benefit, biaya tambahan durasi, jadwal, kuota, booking, dan pendapatan.

### Admin

Admin dapat memverifikasi host, mengelola desa, memantau transaksi, memeriksa pembayaran, menghitung komisi, mengatur payout, dan melihat laporan.

## 5. Fitur Wisatawan

### 5.1 Beranda

- Penjelasan konsep DESAMICRO.
- Pencarian pengalaman atau desa.
- Section Discover, Connect, dan Experience.
- Penjelasan model bisnis.
- Rekomendasi pengalaman desa.
- Tombol menuju katalog pengalaman.

### 5.2 Katalog Pengalaman

Katalog menampilkan kartu pengalaman dengan informasi:

- Foto.
- Judul pengalaman.
- Kategori.
- Harga.
- Durasi.
- Nama host.
- Desa atau lokasi.

Katalog dapat difilter berdasarkan kata kunci, desa, kategori, durasi, harga, dan lokasi.

### 5.3 Detail Pengalaman

Setiap pengalaman memiliki:

- Maksimal tiga foto.
- Deskripsi aktivitas.
- Harga per orang.
- Durasi standar 2–4 jam.
- Jadwal tersedia.
- Sisa kuota.
- Hal yang dipelajari.
- Hal yang dibawa pulang.
- Benefit traveler.
- Rating dan jumlah ulasan.
- Profil host.
- Nomor WhatsApp host.
- Titik kumpul.
- Peta digital desa.

### 5.4 Benefit Traveler

Benefit dapat berupa:

- Bertemu langsung dengan host lokal.
- Kelompok peserta kecil.
- Mendapat produk hasil aktivitas.
- Mendapat makanan atau minuman lokal.
- Mendapat materi atau resep singkat.
- Mendapat pengalaman belajar langsung.

### 5.5 Add-on Durasi

Wisatawan dapat menambahkan durasi aktivitas:

- Durasi standar.
- Tambahan 1 jam.
- Tambahan 2 jam.

Biaya tambahan dihitung berdasarkan harga add-on per jam dan jumlah peserta. Biaya ini masuk ke total booking dan perhitungan komisi.

### 5.6 Booking

Wisatawan wajib login sebelum melakukan booking. Data yang diisi:

- Jadwal.
- Nama wisatawan.
- Nomor WhatsApp.
- Jumlah peserta.
- Tambahan durasi.

Kuota dikunci dalam transaksi database untuk mencegah overbooking.

### 5.7 Pembayaran QRIS

Pembayaran menggunakan Tripay QRIS.

Alur pembayaran:

1. Sistem membuat booking.
2. Sistem membuat QRIS.
3. Wisatawan membayar melalui QRIS.
4. Tripay mengirim callback pembayaran.
5. Sistem memvalidasi signature callback.
6. Jika status `PAID`, booking berubah menjadi `terkonfirmasi`.

### 5.8 Tiket Digital dan Email

Setelah pembayaran berhasil:

- Tiket QR dibuat.
- Tautan tiket dapat dibuka melalui halaman booking.
- Email tiket dikirim menggunakan Resend jika `RESEND_API_KEY` tersedia.
- Email mencantumkan kode booking, jadwal, total pembayaran, QR tiket, dan kontak WhatsApp host.

### 5.9 Rating dan Ulasan

Setelah booking berstatus `selesai`, wisatawan dapat memberikan:

- Rating 1–5 bintang.
- Ulasan maksimal 500 karakter.

Rating dan jumlah ulasan ditampilkan pada halaman detail pengalaman.

### 5.10 Peta Digital Desa

Setiap host terhubung dengan desa yang memiliki link lokasi. Halaman detail menyediakan:

- Kartu titik kumpul.
- Peta digital yang ditampilkan melalui embed.
- Tombol membuka lokasi penuh di Google Maps.

## 6. Fitur Host

Host memiliki dashboard untuk:

- Mengelola profil dan nomor WhatsApp.
- Menambahkan pengalaman.
- Mengatur kategori, deskripsi, harga, dan durasi.
- Menentukan benefit traveler.
- Menentukan harga tambahan durasi.
- Mengelola jadwal dan kuota.
- Melihat booking wisatawan.
- Mengubah status booking.
- Melihat rekap pendapatan.

## 7. Fitur Admin

Admin memiliki dashboard untuk:

- Melihat jumlah booking.
- Melihat pendapatan.
- Menghitung komisi platform.
- Melihat host aktif.
- Memverifikasi host.
- Mengelola data desa.
- Memantau transaksi.
- Mengelola payout host.
- Melihat laporan operasional.

## 8. Model Bisnis

Alur bisnis:

```text
Host menawarkan pengalaman
        ↓
Wisatawan menemukan pengalaman
        ↓
Wisatawan melakukan booking dan pembayaran
        ↓
Host memberikan pengalaman
        ↓
DESAMICRO memperoleh komisi transaksi
```

Komisi platform adalah 10% dari total transaksi.

Contoh:

- Harga dasar: Rp50.000 per orang.
- Tambahan durasi: Rp20.000 per orang.
- Jumlah peserta: 2 orang.
- Total transaksi: Rp140.000.
- Komisi DESAMICRO 10%: Rp14.000.
- Pendapatan host: Rp126.000.

## 9. Aturan Bisnis

- Durasi standar pengalaman adalah 2–4 jam.
- Add-on durasi hanya dapat dipilih 0, 1, atau 2 jam.
- Kuota berkurang saat booking dibuat.
- Kuota dikembalikan ketika booking ditolak atau dibatalkan.
- Total booking mencakup harga dasar dan biaya add-on.
- Harga dan komisi disalin ke data booking agar transaksi lama tidak berubah.
- Maksimal tiga foto disimpan untuk satu pengalaman.
- Ulasan hanya dapat diberikan oleh wisatawan dengan booking selesai.
- Host hanya dapat mengakses data miliknya sendiri.
- Data booking dan pembayaran tidak dibuka untuk publik tanpa token booking.

## 10. Status Booking

```text
menunggu_konfirmasi
        ↓
menunggu_pembayaran
        ↓
terkonfirmasi
        ↓
selesai
```

Status alternatif:

- `ditolak`
- `dibatalkan`

## 11. Data Demo Saat Ini

Database demo dirancang untuk dua host dengan masing-masing empat pengalaman.

### Sari Rahma — Desa Sukamaju

- Jejak Warna Batik.
- Lukis Motif di Atas Kain.
- Racik Pewarna Alami.
- Cerita Motif Nusantara.

### Danu Pratama — Desa Mekarsari

- Dari Kebun ke Cangkir.
- Panggang Kopi di Rumah.
- Jelajah Kebun Kopi Pagi.
- Kelas Seduh Kopi Manual.

## 12. Teknologi

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Supabase Auth.
- Supabase PostgreSQL.
- Supabase Storage.
- Tripay QRIS.
- Resend untuk email tiket.
- Vercel untuk deployment.

## 13. Keamanan dan Validasi

- Row Level Security pada Supabase.
- Validasi input booking di server.
- Pengecekan kuota dalam transaksi database.
- Validasi signature callback Tripay.
- Token acak untuk halaman status booking.
- API key pembayaran dan email disimpan sebagai environment variable.
- Password akun host dibuat melalui Supabase Auth dan tidak disimpan di repository.

## 14. Migration Database

Migration utama dijalankan berurutan:

1. Schema awal.
2. Status booking dan kuota.
3. Storage admin.
4. Data awal.
5. Pembayaran.
6. Fitur traveler.
7. Email tiket setelah pembayaran.
8. Perbaikan total add-on dan peta.
9. Pembersihan data dummy.
10. Seed data demo dua host dan delapan pengalaman.

## 15. Roadmap Pengembangan

- Galeri foto host dengan upload langsung.
- Daftar ulasan publik lengkap pada halaman pengalaman.
- Notifikasi WhatsApp otomatis.
- Reminder jadwal melalui email atau WhatsApp.
- Aplikasi mobile.
- Paket bundling beberapa pengalaman.
- Voucher dan loyalty program.
- Multi-bahasa.
- Peta interaktif dengan pencarian desa.
- Dashboard dampak sosial dan ekonomi desa.

## 16. Flowchart Sistem

Flowchart lengkap wisatawan, host, admin, status booking, dan model bisnis tersedia di [FLOWCHART-DESAMICRO.md](./FLOWCHART-DESAMICRO.md).

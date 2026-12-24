-- Demo presentasi: hanya dua host, masing-masing memiliki empat pengalaman.
insert into public.villages (id, name, district, province, maps_url) values
  ('10000000-0000-0000-0000-000000000001', 'Desa Sukamaju', 'Kabupaten Bogor', 'Jawa Barat', 'https://www.google.com/maps/search/?api=1&query=Desa+Sukamaju+Bogor'),
  ('10000000-0000-0000-0000-000000000002', 'Desa Mekarsari', 'Kabupaten Temanggung', 'Jawa Tengah', 'https://www.google.com/maps/search/?api=1&query=Desa+Mekarsari+Temanggung')
on conflict (id) do nothing;

insert into public.hosts (id, village_id, name, bio, skills, languages, phone, status) values
  ('10000000-0000-0000-0000-000000000011', '10000000-0000-0000-0000-000000000001', 'Sari Rahma', 'Perajin batik yang mengajarkan motif pesisir dan pewarnaan alami kepada pengunjung.', '{Membatik,Pewarnaan alami,Seni budaya}', '{Indonesia,Sunda}', '6281234500011', 'aktif'),
  ('10000000-0000-0000-0000-000000000012', '10000000-0000-0000-0000-000000000002', 'Danu Pratama', 'Petani kopi yang mengajak tamu mengenal perjalanan biji kopi dari kebun sampai cangkir.', '{Kopi,Panen,Cupping}', '{Indonesia,Jawa}', '6281234500012', 'aktif')
on conflict (id) do nothing;

delete from public.experiences where id = '10000000-0000-0000-0000-000000000023'::uuid;
delete from public.hosts where id = '10000000-0000-0000-0000-000000000013'::uuid;
delete from public.villages where id = '10000000-0000-0000-0000-000000000003'::uuid;

insert into public.experiences (id, host_id, title, slug, category, description, learn, take_home, benefits, price, extra_hour_price, duration_hours, meeting_point, status) values
  ('10000000-0000-0000-0000-000000000024', '10000000-0000-0000-0000-000000000011', 'Lukis Motif di Atas Kain', 'lukis-motif-di-atas-kain', 'Seni & Budaya', 'Membuat motif personal di atas kain dengan bimbingan perajin batik desa.', '{Menyusun pola,Mencampur warna,Finishing kain}', '{Kain lukis karya sendiri}', '{Bahan lengkap,Foto bersama perajin,Kelompok kecil}', 65000, 20000, 3, 'Studio Batik Sari, Desa Sukamaju', 'aktif'),
  ('10000000-0000-0000-0000-000000000025', '10000000-0000-0000-0000-000000000011', 'Racik Pewarna Alami', 'racik-pewarna-alami', 'Seni & Budaya', 'Mengenal tanaman pewarna dan mencoba proses pewarnaan kain yang ramah lingkungan.', '{Mengenal tanaman pewarna,Merebus bahan,Mewarnai kain}', '{Sapu tangan berwarna alami}', '{Minuman selamat datang,Modul singkat,Produk dibawa pulang}', 55000, 20000, 2, 'Kebun Pewarna Sari, Desa Sukamaju', 'aktif'),
  ('10000000-0000-0000-0000-000000000026', '10000000-0000-0000-0000-000000000011', 'Cerita Motif Nusantara', 'cerita-motif-nusantara', 'Seni & Budaya', 'Menyusuri cerita di balik motif dan mencoba menggambar pola batik sederhana.', '{Sejarah motif,Menggambar pola,Membaca simbol budaya}', '{Kartu motif buatan sendiri}', '{Tur galeri mini,Teh lokal,Sesi tanya jawab}', 45000, 15000, 2, 'Galeri Sari, Desa Sukamaju', 'aktif'),
  ('10000000-0000-0000-0000-000000000027', '10000000-0000-0000-0000-000000000012', 'Panggang Kopi di Rumah', 'panggang-kopi-di-rumah', 'Kuliner & Alam', 'Belajar menyangrai biji kopi dan mengenali karakter rasa bersama petani lokal.', '{Memilih biji,Menyangrai kopi,Mengenali aroma}', '{Satu paket kopi sangrai}', '{Cicip kopi,Resep seduh,Kontak petani langsung}', 85000, 25000, 3, 'Rumah Sangrai Danu, Desa Mekarsari', 'aktif'),
  ('10000000-0000-0000-0000-000000000028', '10000000-0000-0000-0000-000000000012', 'Jelajah Kebun Kopi Pagi', 'jelajah-kebun-kopi-pagi', 'Kuliner & Alam', 'Berjalan santai di kebun kopi dan mempelajari cara merawat tanaman dari petani.', '{Mengenal tanaman kopi,Memetik buah matang,Merawat kebun}', '{Buah kopi pilihan}', '{Sarapan desa,Pemandu lokal,Foto di kebun}', 70000, 25000, 2, 'Pintu Kebun Danu, Desa Mekarsari', 'aktif'),
  ('10000000-0000-0000-0000-000000000029', '10000000-0000-0000-0000-000000000012', 'Kelas Seduh Kopi Manual', 'kelas-seduh-kopi-manual', 'Kuliner & Alam', 'Mencoba beberapa teknik seduh manual dan menemukan rasa kopi yang paling cocok.', '{Grind size,Pour over,French press}', '{Kopi pilihan dan kartu resep}', '{Tiga metode seduh,Kue tradisional,Resep digital}', 60000, 20000, 2, 'Kedai Danu, Desa Mekarsari', 'aktif');

insert into public.experience_photos (experience_id, url, "order") values
  ('10000000-0000-0000-0000-000000000024', '/contoh-batik.svg', 0),
  ('10000000-0000-0000-0000-000000000025', '/contoh-batik.svg', 0),
  ('10000000-0000-0000-0000-000000000026', '/contoh-batik.svg', 0),
  ('10000000-0000-0000-0000-000000000027', '/contoh-kopi.svg', 0),
  ('10000000-0000-0000-0000-000000000028', '/contoh-kopi.svg', 0),
  ('10000000-0000-0000-0000-000000000029', '/contoh-kopi.svg', 0)
on conflict do nothing;

insert into public.slots (experience_id, starts_at, quota) values
  ('10000000-0000-0000-0000-000000000024', '2027-01-19 09:00:00+07', 8),
  ('10000000-0000-0000-0000-000000000025', '2027-01-20 09:00:00+07', 8),
  ('10000000-0000-0000-0000-000000000026', '2027-01-21 13:00:00+07', 8),
  ('10000000-0000-0000-0000-000000000027', '2027-01-19 07:00:00+07', 6),
  ('10000000-0000-0000-0000-000000000028', '2027-01-20 07:00:00+07', 6),
  ('10000000-0000-0000-0000-000000000029', '2027-01-21 09:00:00+07', 6);

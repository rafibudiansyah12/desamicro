-- Data demo realistis untuk presentasi. Semua nama di bawah bersifat fiktif.
insert into public.villages (id, name, district, province, maps_url) values
  ('10000000-0000-0000-0000-000000000001', 'Desa Sukamaju', 'Kabupaten Bogor', 'Jawa Barat', 'https://www.google.com/maps/search/?api=1&query=Desa+Sukamaju+Bogor'),
  ('10000000-0000-0000-0000-000000000002', 'Desa Mekarsari', 'Kabupaten Temanggung', 'Jawa Tengah', 'https://www.google.com/maps/search/?api=1&query=Desa+Mekarsari+Temanggung'),
  ('10000000-0000-0000-0000-000000000003', 'Desa Sumberrejo', 'Kabupaten Bantul', 'Daerah Istimewa Yogyakarta', 'https://www.google.com/maps/search/?api=1&query=Desa+Sumberrejo+Bantul')
on conflict (id) do nothing;

insert into public.hosts (id, village_id, name, bio, skills, languages, phone, status) values
  ('10000000-0000-0000-0000-000000000011', '10000000-0000-0000-0000-000000000001', 'Sari Rahma', 'Perajin batik yang mengajarkan motif pesisir dan pewarnaan alami kepada pengunjung.', '{Membatik,Pewarnaan alami,Seni budaya}', '{Indonesia,Sunda}', '6281234500011', 'aktif'),
  ('10000000-0000-0000-0000-000000000012', '10000000-0000-0000-0000-000000000002', 'Danu Pratama', 'Petani kopi yang mengajak tamu mengenal perjalanan biji kopi dari kebun sampai cangkir.', '{Kopi,Panen,Cupping}', '{Indonesia,Jawa}', '6281234500012', 'aktif'),
  ('10000000-0000-0000-0000-000000000013', '10000000-0000-0000-0000-000000000003', 'Rina Lestari', 'Pengrajin anyaman yang menjaga teknik bambu warisan keluarga.', '{Anyaman,Bambu,Kerajinan}', '{Indonesia,Jawa}', '6281234500013', 'aktif')
on conflict (id) do nothing;

insert into public.experiences (id, host_id, title, slug, category, description, learn, take_home, benefits, price, extra_hour_price, duration_hours, meeting_point, status) values
  ('10000000-0000-0000-0000-000000000021', '10000000-0000-0000-0000-000000000011', 'Jejak Warna Batik', 'jejak-warna-batik', 'Seni & Budaya', 'Mengenal motif batik, mencoba canting, dan membuat karya kecil bersama perajin lokal.', '{Mengenal motif batik,Menggunakan canting,Pewarnaan alami}', '{Kain batik karya sendiri}', '{Bertemu perajin lokal,Kelompok kecil,Karya untuk dibawa pulang}', 50000, 20000, 2, 'Rumah Batik Sari, Desa Sukamaju', 'aktif'),
  ('10000000-0000-0000-0000-000000000022', '10000000-0000-0000-0000-000000000012', 'Dari Kebun ke Cangkir', 'dari-kebun-ke-cangkir', 'Kuliner & Alam', 'Mengikuti perjalanan kopi desa dari kebun, memilih biji, dan menyeduh kopi bersama petani lokal.', '{Mengenal tanaman kopi,Menilai biji kopi,Menyeduh kopi}', '{Satu bungkus kopi desa}', '{Tur kebun,Kopi hasil seduhan,Kontak langsung dengan petani}', 75000, 25000, 3, 'Kebun Kopi Danu, Desa Mekarsari', 'aktif'),
  ('10000000-0000-0000-0000-000000000023', '10000000-0000-0000-0000-000000000013', 'Anyaman Bambu untuk Pemula', 'anyaman-bambu-untuk-pemula', 'Kerajinan', 'Membuat keranjang kecil dari bambu sambil mendengar cerita tentang kerajinan keluarga di desa.', '{Memilih bambu,Membuat pola dasar,Teknik menganyam}', '{Keranjang bambu karya sendiri}', '{Bahan sudah disiapkan,Suasana belajar santai,Produk dibawa pulang}', 60000, 20000, 2, 'Rumah Anyaman Rina, Desa Sumberrejo', 'aktif')
on conflict (id) do nothing;

insert into public.experience_photos (experience_id, url, "order") values
  ('10000000-0000-0000-0000-000000000021', '/contoh-batik.svg', 0),
  ('10000000-0000-0000-0000-000000000022', '/contoh-kopi.svg', 0),
  ('10000000-0000-0000-0000-000000000023', '/contoh-anyaman.svg', 0)
on conflict do nothing;

insert into public.slots (experience_id, starts_at, quota) values
  ('10000000-0000-0000-0000-000000000021', '2027-01-15 08:00:00+07', 8),
  ('10000000-0000-0000-0000-000000000021', '2027-01-15 13:00:00+07', 8),
  ('10000000-0000-0000-0000-000000000022', '2027-01-16 07:00:00+07', 6),
  ('10000000-0000-0000-0000-000000000022', '2027-01-17 07:00:00+07', 6),
  ('10000000-0000-0000-0000-000000000023', '2027-01-16 09:00:00+07', 8),
  ('10000000-0000-0000-0000-000000000023', '2027-01-18 13:00:00+07', 8);

insert into public.villages (id, name, district, province, maps_url) values
  ('00000000-0000-0000-0000-000000000002', 'Desa Contoh Mekarsari', 'Kabupaten Contoh', 'Jawa Barat', 'https://maps.google.com/?q=Desa+Contoh+Mekarsari'),
  ('00000000-0000-0000-0000-000000000003', 'Desa Contoh Sumberrejo', 'Kabupaten Contoh', 'Jawa Tengah', 'https://maps.google.com/?q=Desa+Contoh+Sumberrejo')
on conflict (id) do nothing;

insert into public.hosts (id, village_id, name, bio, skills, languages, phone, status) values
  ('00000000-0000-0000-0000-000000000012', '00000000-0000-0000-0000-000000000002', 'Pak Danu (Contoh)', 'Petani kopi yang mengajak tamu mengenal perjalanan biji kopi dari kebun.', '{Kopi,Panen,Pengolahan}', '{Indonesia,Jawa}', '6281234567891', 'aktif'),
  ('00000000-0000-0000-0000-000000000013', '00000000-0000-0000-0000-000000000003', 'Mbak Rina (Contoh)', 'Pengrajin anyaman yang menjaga teknik warisan keluarga.', '{Anyaman,Bambu,Kerajinan}', '{Indonesia,Jawa}', '6281234567892', 'aktif')
on conflict (id) do nothing;

insert into public.experiences (id, host_id, title, slug, category, description, learn, take_home, price, duration_hours, meeting_point, status) values
  ('00000000-0000-0000-0000-000000000022', '00000000-0000-0000-0000-000000000012', 'Dari Kebun ke Cangkir (Contoh)', 'dari-kebun-ke-cangkir-contoh', 'Kuliner & Alam', 'Ikuti perjalanan kopi desa dari kebun, pilih biji, dan seduh secangkir kopi bersama petani lokal.', '{Mengenal tanaman kopi,Menilai biji kopi,Menyeduh kopi}', '{Satu bungkus kopi desa}', 75000, 3, 'Kebun Kopi Pak Danu, Desa Contoh Mekarsari', 'aktif'),
  ('00000000-0000-0000-0000-000000000023', '00000000-0000-0000-0000-000000000013', 'Anyaman Bambu untuk Pemula (Contoh)', 'anyaman-bambu-untuk-pemula-contoh', 'Kerajinan', 'Buat keranjang kecil dari bambu sambil mendengar cerita tentang kerajinan keluarga di desa.', '{Memilih bambu,Membuat pola dasar,Teknik menganyam}', '{Keranjang bambu karya sendiri}', 60000, 2, 'Rumah Anyaman Mbak Rina, Desa Contoh Sumberrejo', 'aktif')
on conflict (id) do nothing;

insert into public.experience_photos (experience_id, url, "order") values
  ('00000000-0000-0000-0000-000000000022', '/contoh-kopi.svg', 0),
  ('00000000-0000-0000-0000-000000000023', '/contoh-anyaman.svg', 0)
on conflict do nothing;

insert into public.slots (experience_id, starts_at, quota) values
  ('00000000-0000-0000-0000-000000000022', '2027-01-11 07:00:00+07', 6),
  ('00000000-0000-0000-0000-000000000022', '2027-01-12 07:00:00+07', 6),
  ('00000000-0000-0000-0000-000000000023', '2027-01-11 09:00:00+07', 8),
  ('00000000-0000-0000-0000-000000000023', '2027-01-13 13:00:00+07', 8);

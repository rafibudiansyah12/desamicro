-- Hapus data contoh dari seed DESAMICRO.
-- ID di bawah adalah ID tetap yang digunakan oleh migration sample_experiences.sql.
do $$
begin
  delete from public.payouts
  where booking_id in (
    select b.id from public.bookings b
    join public.slots s on s.id = b.slot_id
    where s.experience_id in (
      '00000000-0000-0000-0000-000000000021'::uuid,
      '00000000-0000-0000-0000-000000000022'::uuid,
      '00000000-0000-0000-0000-000000000023'::uuid
    )
  );

  delete from public.experience_reviews
  where experience_id in (
    '00000000-0000-0000-0000-000000000021'::uuid,
    '00000000-0000-0000-0000-000000000022'::uuid,
    '00000000-0000-0000-0000-000000000023'::uuid
  );

  delete from public.bookings
  where slot_id in (
    select id from public.slots where experience_id in (
      '00000000-0000-0000-0000-000000000021'::uuid,
      '00000000-0000-0000-0000-000000000022'::uuid,
      '00000000-0000-0000-0000-000000000023'::uuid
    )
  );

  delete from public.experience_photos where experience_id in (
    '00000000-0000-0000-0000-000000000021'::uuid,
    '00000000-0000-0000-0000-000000000022'::uuid,
    '00000000-0000-0000-0000-000000000023'::uuid
  );
  delete from public.experiences where id in (
    '00000000-0000-0000-0000-000000000021'::uuid,
    '00000000-0000-0000-0000-000000000022'::uuid,
    '00000000-0000-0000-0000-000000000023'::uuid
  );
  delete from public.hosts where id in (
    '00000000-0000-0000-0000-000000000011'::uuid,
    '00000000-0000-0000-0000-000000000012'::uuid,
    '00000000-0000-0000-0000-000000000013'::uuid
  );
  delete from public.villages where id in (
    '00000000-0000-0000-0000-000000000001'::uuid,
    '00000000-0000-0000-0000-000000000002'::uuid,
    '00000000-0000-0000-0000-000000000003'::uuid
  );
end;
$$;

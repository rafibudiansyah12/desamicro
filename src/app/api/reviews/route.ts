import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  const body = await request.json() as { token?: unknown; rating?: unknown; review?: unknown };
  const rating = Number(body.rating); const review = String(body.review ?? "").trim();
  if (typeof body.token !== "string" || !Number.isInteger(rating) || rating < 1 || rating > 5 || review.length < 5 || review.length > 500) return NextResponse.json({ error: "Rating dan ulasan belum valid." }, { status: 400 });
  const { data: booking } = await supabase.from("bookings").select("id,user_id,slot:slots(experience_id)").eq("token", body.token).eq("user_id", user.id).eq("status", "selesai").maybeSingle();
  if (!booking) return NextResponse.json({ error: "Ulasan hanya dapat dibuat setelah pengalaman selesai." }, { status: 403 });
  const slot = booking.slot as unknown as { experience_id: string };
  const { error } = await supabase.from("experience_reviews").insert({ experience_id: slot.experience_id, booking_id: booking.id, user_id: user.id, guest_name: user.email?.split("@")[0] ?? "Traveler", rating, review });
  return error ? NextResponse.json({ error: "Ulasan sudah pernah dibuat atau gagal disimpan." }, { status: 400 }) : NextResponse.json({ ok: true });
}

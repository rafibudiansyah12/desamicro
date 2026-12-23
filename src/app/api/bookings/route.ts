import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { slotId?: unknown; guestName?: unknown; guestPhone?: unknown; pax?: unknown };
    const slotId = typeof body.slotId === "string" ? body.slotId : "";
    const guestName = typeof body.guestName === "string" ? body.guestName.trim() : "";
    const guestPhone = typeof body.guestPhone === "string" ? body.guestPhone.trim() : "";
    const pax = Number(body.pax);
    if (!slotId || guestName.length < 2 || guestName.length > 80 || !/^\+?[0-9\s-]{8,20}$/.test(guestPhone) || !Number.isInteger(pax) || pax < 1 || pax > 20) {
      return NextResponse.json({ error: "Periksa nama, nomor WhatsApp, dan jumlah peserta (maksimal 20 orang)." }, { status: 400 });
    }
    const supabase = await createClient();
    const bookingResponse = await supabase.rpc("create_booking", { p_slot_id: slotId, p_guest_name: guestName, p_guest_phone: guestPhone.replace(/[\s-]/g, ""), p_pax: pax });
    if (bookingResponse.error || !bookingResponse.data) return NextResponse.json({ error: bookingResponse.error?.message ?? "Booking tidak dapat dibuat. Kuota mungkin sudah penuh." }, { status: 400 });
    const created = bookingResponse.data as { token: string };
    const statusResponse = await supabase.rpc("get_booking_status", { p_token: created.token }).maybeSingle();
    if (statusResponse.error || !statusResponse.data) return NextResponse.json({ error: "Booking tersimpan, tetapi detail lanjutan gagal dimuat." }, { status: 500 });
    const status = statusResponse.data as { code: string; host_phone: string; experience_title: string; guest_name: string; pax: number; starts_at: string; total: number };
    const message = `Halo, saya ingin memesan pengalaman ${status.experience_title}.\nKode booking: ${status.code}\nNama: ${status.guest_name}\nJumlah peserta: ${status.pax}\nJadwal: ${new Date(status.starts_at).toLocaleString("id-ID")}\nTotal: Rp${status.total.toLocaleString("id-ID")}`;
    return NextResponse.json({ token: created.token, statusUrl: `/booking/${created.token}`, whatsappUrl: `https://wa.me/${status.host_phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}` });
  } catch {
    return NextResponse.json({ error: "Permintaan booking tidak valid." }, { status: 400 });
  }
}

import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createHmac } from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { slotId?: unknown; guestName?: unknown; guestPhone?: unknown; pax?: unknown; extraHours?: unknown };
    const slotId = typeof body.slotId === "string" ? body.slotId : "";
    const guestName = typeof body.guestName === "string" ? body.guestName.trim() : "";
    const guestPhone = typeof body.guestPhone === "string" ? body.guestPhone.trim() : "";
    const pax = Number(body.pax);
    const extraHours = Number(body.extraHours ?? 0);
    if (!slotId || guestName.length < 2 || guestName.length > 80 || !/^\+?[0-9\s-]{8,20}$/.test(guestPhone) || !Number.isInteger(pax) || pax < 1 || pax > 20 || !Number.isInteger(extraHours) || extraHours < 0 || extraHours > 2) {
      return NextResponse.json({ error: "Periksa nama, nomor WhatsApp, dan jumlah peserta (maksimal 20 orang)." }, { status: 400 });
    }
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Silakan login terlebih dahulu sebelum membuat booking." }, { status: 401 });
    const missingTripay = ["TRIPAY_API_KEY", "TRIPAY_PRIVATE_KEY", "TRIPAY_MERCHANT_CODE"].filter((key) => !process.env[key]);
    if (missingTripay.length) return NextResponse.json({ error: `Payment gateway Tripay belum dikonfigurasi: ${missingTripay.join(", ")}.` }, { status: 503 });
    const tripayApiKey = process.env.TRIPAY_API_KEY as string;
    const tripayPrivateKey = process.env.TRIPAY_PRIVATE_KEY as string;
    const tripayMerchantCode = process.env.TRIPAY_MERCHANT_CODE as string;
    const bookingResponse = await supabase.rpc("create_booking", { p_slot_id: slotId, p_guest_name: guestName, p_guest_phone: guestPhone.replace(/[\s-]/g, ""), p_pax: pax, p_extra_hours: extraHours });
    if (bookingResponse.error || !bookingResponse.data) return NextResponse.json({ error: bookingResponse.error?.message ?? "Booking tidak dapat dibuat. Kuota mungkin sudah penuh." }, { status: 400 });
    const created = bookingResponse.data as { token: string };
    const statusResponse = await supabase.rpc("get_booking_status", { p_token: created.token }).maybeSingle();
    if (statusResponse.error || !statusResponse.data) return NextResponse.json({ error: "Booking tersimpan, tetapi detail lanjutan gagal dimuat." }, { status: 500 });
    const status = statusResponse.data as { code: string; host_phone: string; experience_title: string; guest_name: string; pax: number; starts_at: string; total: number };
    const merchantRef = status.code;
    const amount = status.total;
    const signature = createHmac("sha256", tripayPrivateKey).update(`${tripayMerchantCode}${merchantRef}${amount}`).digest("hex");
    const siteUrl = new URL(request.url).origin;
    const tripayUrl = process.env.TRIPAY_IS_PRODUCTION === "true" ? "https://tripay.co.id/api/transaction/create" : "https://tripay.co.id/api-sandbox/transaction/create";
    const tripayResponse = await fetch(tripayUrl, { method: "POST", headers: { Authorization: `Bearer ${tripayApiKey}`, "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ method: process.env.TRIPAY_PAYMENT_METHOD ?? "QRIS2", merchant_ref: merchantRef, amount, customer_name: status.guest_name, customer_email: user.email, customer_phone: guestPhone.replace(/[\s-]/g, ""), order_items: [{ sku: status.code, name: status.experience_title, price: amount, quantity: 1 }], callback_url: `${siteUrl}/api/payments/tripay`, return_url: `${siteUrl}/booking/${created.token}`, expired_time: Math.floor(Date.now() / 1000) + 3600, signature }) });
    const tripayData = await tripayResponse.json() as { success?: boolean; message?: string; data?: { reference?: string; qr_url?: string | null; checkout_url?: string | null } };
    const paymentQrUrl = tripayData.data?.qr_url ?? null;
    if (!tripayResponse.ok || !tripayData.success || !paymentQrUrl) return NextResponse.json({ error: tripayData.message ?? "QRIS Tripay gagal dibuat." }, { status: 502 });
    const paymentUpdate = await supabase.rpc("set_booking_payment", { p_token: created.token, p_order_id: merchantRef, p_qr_url: paymentQrUrl });
    if (paymentUpdate.error) return NextResponse.json({ error: "QRIS berhasil dibuat, tetapi booking gagal menyimpan detail pembayaran." }, { status: 500 });
    const message = `Halo, saya ingin memesan pengalaman ${status.experience_title}.\nKode booking: ${status.code}\nNama: ${status.guest_name}\nJumlah peserta: ${status.pax}\nJadwal: ${new Date(status.starts_at).toLocaleString("id-ID")}\nTotal: Rp${status.total.toLocaleString("id-ID")}`;
    const statusUrl = new URL(`/booking/${created.token}`, request.url).toString();
    if (process.env.RESEND_API_KEY && user.email) {
      const emailHtml = '<div style="font-family:Arial,sans-serif;color:#344c3a"><h1>Tiket booking DESAMICRO</h1><p>Kode booking: <strong>' + status.code + '</strong></p><p>' + status.experience_title + '<br/>' + new Date(status.starts_at).toLocaleString("id-ID") + '<br/>' + status.pax + ' peserta · Rp' + status.total.toLocaleString("id-ID") + '</p><p><a href="' + statusUrl + '">Buka tiket dan QR</a></p><img alt="QR tiket" width="220" height="220" src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(statusUrl) + '" /></div>';
      await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: process.env.RESEND_FROM_EMAIL ?? "DESAMICRO <onboarding@resend.dev>", to: [user.email], subject: `Tiket DESAMICRO ${status.code}`, html: emailHtml }) }).catch(() => null);
    }
    return NextResponse.json({ token: created.token, statusUrl: `/booking/${created.token}`, paymentQrUrl, whatsappUrl: `https://wa.me/${status.host_phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}` });
  } catch {
    return NextResponse.json({ error: "Permintaan booking tidak valid." }, { status: 400 });
  }
}

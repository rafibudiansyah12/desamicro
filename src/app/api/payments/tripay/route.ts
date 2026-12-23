import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  if (!process.env.TRIPAY_PRIVATE_KEY) return NextResponse.json({ error: "Payment gateway belum dikonfigurasi." }, { status: 503 });
  const tripayPrivateKey = process.env.TRIPAY_PRIVATE_KEY as string;
  const raw = await request.text();
  const signature = request.headers.get("x-callback-signature") ?? "";
  const expected = createHmac("sha256", tripayPrivateKey).update(raw).digest("hex");
  const valid = signature.length === expected.length && timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!valid) return NextResponse.json({ success: false, message: "Signature tidak valid." }, { status: 403 });
  const body = JSON.parse(raw) as { merchant_ref?: string; status?: string };
  const supabase = await createClient();
  const { error } = await supabase.rpc("mark_booking_payment", { p_order_id: body.merchant_ref, p_status: body.status ?? "FAILED" });
  if (error) return NextResponse.json({ success: false, message: "Status pembayaran gagal disimpan." }, { status: 500 });
  return NextResponse.json({ success: true });
}

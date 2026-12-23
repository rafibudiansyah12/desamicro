import { createHash, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  if (!process.env.MIDTRANS_SERVER_KEY) return NextResponse.json({ error: "Payment gateway belum dikonfigurasi." }, { status: 503 });
  const body = await request.json() as { order_id?: string; status_code?: string; gross_amount?: string; signature_key?: string; transaction_status?: string };
  const raw = `${body.order_id ?? ""}${body.status_code ?? ""}${body.gross_amount ?? ""}${process.env.MIDTRANS_SERVER_KEY}`;
  const expected = createHash("sha512").update(raw).digest("hex");
  const valid = body.signature_key && body.signature_key.length === expected.length && timingSafeEqual(Buffer.from(body.signature_key), Buffer.from(expected));
  if (!valid) return NextResponse.json({ error: "Signature tidak valid." }, { status: 403 });
  const supabase = await createClient();
  const { error } = await supabase.rpc("mark_booking_payment", { p_order_id: body.order_id, p_status: body.transaction_status ?? "pending" });
  if (error) return NextResponse.json({ error: "Status pembayaran gagal disimpan." }, { status: 500 });
  return NextResponse.json({ ok: true });
}

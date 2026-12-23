"use client";

import { useState } from "react";
import Link from "next/link";
import type { Slot } from "@/lib/types";

type Props = { slots: Slot[]; authenticated: boolean; loginHref: string };

export function BookingForm({ slots, authenticated, loginHref }: Props) {
  const availableSlots = slots.filter((slot) => !slot.is_blocked && slot.quota > slot.booked_pax);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ statusUrl: string; whatsappUrl: string; paymentQrUrl: string } | null>(null);
  if (result) return <div className="rounded-3xl border border-beige bg-white/80 p-5"><h3 className="font-serif text-2xl text-forest">Scan QR untuk membayar</h3><p className="mt-2 text-sm leading-6 text-brown/70">Selesaikan pembayaran QRIS. Setelah berhasil, status booking akan berubah menjadi terkonfirmasi dan tiket masuk dapat digunakan.</p><div className="mx-auto mt-5 w-fit rounded-2xl bg-white p-3 shadow-sm"><img src={result.paymentQrUrl} alt="QRIS pembayaran" className="h-56 w-56" /></div><div className="mt-5 grid gap-3"><Link href={result.statusUrl} className="rounded-xl bg-forest px-5 py-3 text-center font-semibold text-cream">Cek status pembayaran</Link><a href={result.whatsappUrl} target="_blank" rel="noreferrer" className="rounded-xl border border-forest px-5 py-3 text-center font-semibold text-forest">Buka WhatsApp host</a></div></div>;
  if (availableSlots.length === 0) return <div className="rounded-3xl border border-beige bg-white/60 p-5 text-sm text-brown/70">Belum ada slot yang dapat dipesan.</div>;
  if (!authenticated) return <div className="rounded-3xl border border-beige bg-white/70 p-6"><p className="eyebrow">Booking aman</p><h3 className="mt-2 font-serif text-2xl text-forest">Masuk untuk memesan</h3><p className="mt-2 text-sm leading-6 text-brown/70">Login terlebih dahulu agar tiket dan QR booking bisa dikirim ke email kamu.</p><Link href={loginHref} className="btn-primary mt-5 w-full">Masuk dengan email atau Google</Link></div>;
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setIsSubmitting(true); setError(null);
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/bookings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slotId: form.get("slotId"), guestName: form.get("guestName"), guestPhone: form.get("guestPhone"), pax: form.get("pax") }) });
    const data = await response.json() as { error?: string; statusUrl?: string; whatsappUrl?: string; paymentQrUrl?: string };
    setIsSubmitting(false);
    if (!response.ok || !data.statusUrl || !data.whatsappUrl || !data.paymentQrUrl) { setError(data.error ?? "Booking gagal dibuat."); return; }
    setResult({ statusUrl: data.statusUrl, whatsappUrl: data.whatsappUrl, paymentQrUrl: data.paymentQrUrl });
  }
  return <form onSubmit={submit} className="space-y-4 rounded-3xl border border-beige bg-white/70 p-5"><div><h3 className="font-serif text-2xl text-forest">Pesan pengalaman</h3><p className="mt-2 text-sm text-brown/70">Tiket dan QR akan dikirim ke email akun yang sedang login.</p></div>
    <label className="block text-sm font-semibold">Jadwal<select name="slotId" required className="mt-1 w-full rounded-xl border border-beige bg-cream px-3 py-3 font-normal">{availableSlots.map((slot) => <option key={slot.id} value={slot.id}>{new Date(slot.starts_at).toLocaleDateString("id-ID", { dateStyle: "medium" })} · {new Date(slot.starts_at).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} WIB · sisa {slot.quota - slot.booked_pax}</option>)}</select></label>
    <label className="block text-sm font-semibold">Nama<input name="guestName" required minLength={2} maxLength={80} className="mt-1 w-full rounded-xl border border-beige bg-cream px-4 py-3 font-normal" /></label>
    <label className="block text-sm font-semibold">Nomor WhatsApp<input name="guestPhone" required inputMode="tel" placeholder="08xxxxxxxxxx" className="mt-1 w-full rounded-xl border border-beige bg-cream px-4 py-3 font-normal" /></label>
    <label className="block text-sm font-semibold">Jumlah peserta<input name="pax" required type="number" min="1" max="20" defaultValue="1" className="mt-1 w-full rounded-xl border border-beige bg-cream px-4 py-3 font-normal" /></label>
    {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}<button disabled={isSubmitting} className="w-full rounded-xl bg-forest px-5 py-3 font-semibold text-cream disabled:cursor-wait disabled:opacity-60">{isSubmitting ? "Menyimpan booking..." : "Buat tiket booking"}</button>
  </form>;
}

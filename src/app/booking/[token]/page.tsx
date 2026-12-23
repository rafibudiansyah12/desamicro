import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { getBookingStatus } from "@/lib/data";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ token: string }> };
const labels: Record<string, string> = { menunggu_konfirmasi: "Menunggu konfirmasi host", menunggu_pembayaran: "Menunggu pembayaran", terkonfirmasi: "Terkonfirmasi", selesai: "Selesai", ditolak: "Ditolak", dibatalkan: "Dibatalkan" };

export default async function BookingStatusPage({ params }: Props) {
  const { token } = await params;
  const result = await getBookingStatus(token);
  if (result.error) return <><Navbar /><main className="min-h-screen bg-cream px-5 py-12 text-center"><h1 className="font-serif text-3xl text-forest">Status belum bisa dimuat</h1><p className="mt-3 text-sm text-brown/70">{result.error}</p></main></>;
  if (!result.data) notFound();
  const booking = result.data;
  return <><Navbar /><main className="min-h-screen bg-cream px-5 py-10 text-brown"><div className="mx-auto max-w-xl"><Link href="/" className="text-sm font-semibold text-forest">← Beranda</Link><section className="mt-6 rounded-3xl border border-beige bg-white/70 p-6"><p className="text-sm text-brown/60">Kode booking</p><p className="mt-1 font-mono text-xl font-semibold text-forest">{booking.code}</p><div className="mt-5 rounded-2xl bg-sage/15 p-4"><p className="text-sm text-brown/60">Status</p><p className="mt-1 font-semibold text-forest">{labels[booking.status] ?? booking.status}</p></div><dl className="mt-6 space-y-4 text-sm"><div className="flex justify-between gap-4"><dt className="text-brown/60">Pengalaman</dt><dd className="text-right font-semibold">{booking.experience_title}</dd></div><div className="flex justify-between gap-4"><dt className="text-brown/60">Nama</dt><dd className="text-right">{booking.guest_name}</dd></div><div className="flex justify-between gap-4"><dt className="text-brown/60">Jadwal</dt><dd className="text-right">{new Date(booking.starts_at).toLocaleString("id-ID")}</dd></div><div className="flex justify-between gap-4"><dt className="text-brown/60">Peserta</dt><dd>{booking.pax} orang</dd></div><div className="flex justify-between gap-4 border-t border-beige pt-4"><dt className="font-semibold">Total</dt><dd className="font-semibold text-forest">Rp{booking.total.toLocaleString("id-ID")}</dd></div></dl><p className="mt-6 text-xs leading-5 text-brown/60">Simpan tautan ini untuk memeriksa status booking. Jangan bagikan kepada orang lain.</p></section></div></main></>;
}

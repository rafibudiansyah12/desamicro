import Link from "next/link";
import { redirect } from "next/navigation";
import { getHostContext } from "@/lib/host-auth";

export default async function HostPanelLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const context = await getHostContext();
  if (!context) redirect("/login");
  return <div className="page-shell text-brown"><header className="sticky top-0 z-20 border-b border-beige bg-cream/90 backdrop-blur-md"><nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3"><Link href="/host-panel" className="flex items-center gap-2 font-serif text-2xl text-forest"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-sm text-cream">D</span>Panel Host</Link><div className="flex flex-wrap items-center gap-1 rounded-full border border-beige bg-white/60 p-1 text-xs font-semibold"><Link className="rounded-full px-3 py-2 hover:bg-beige/50" href="/host-panel/pengalaman">Pengalaman</Link><Link className="rounded-full px-3 py-2 hover:bg-beige/50" href="/host-panel/jadwal">Jadwal</Link><Link className="rounded-full px-3 py-2 hover:bg-beige/50" href="/host-panel/booking">Booking</Link><Link className="rounded-full px-3 py-2 hover:bg-beige/50" href="/host-panel/pendapatan">Pendapatan</Link><form action="/api/auth/logout" method="post"><button className="rounded-full bg-forest px-3 py-2 text-cream">Keluar</button></form></div></nav></header>{children}</div>;
}

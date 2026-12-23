import Link from "next/link";

export function Footer() {
  return <footer className="border-t border-beige bg-forest text-cream">
    <div className="page-container grid gap-10 py-12 sm:grid-cols-[1.3fr_.7fr_.7fr]">
      <div><Link href="/" className="font-serif text-3xl">DESAMICRO</Link><p className="mt-4 max-w-sm text-sm leading-7 text-cream/70">Ruang kecil untuk menemukan cerita, keterampilan, dan keramahan dari desa-desa Indonesia.</p></div>
      <div><p className="text-xs font-bold uppercase tracking-[.18em] text-beige">Jelajahi</p><div className="mt-4 grid gap-3 text-sm text-cream/75"><Link href="/">Beranda</Link><Link href="/pengalaman">Pengalaman</Link><Link href="/#tentang">Tentang kami</Link></div></div>
      <div><p className="text-xs font-bold uppercase tracking-[.18em] text-beige">Bergabung</p><p className="mt-4 text-sm leading-7 text-cream/70">Punya cerita dan pengalaman yang ingin dibagikan?</p><Link href="/login" className="mt-4 inline-flex text-sm font-semibold text-beige">Masuk sebagai host <span className="ml-2">→</span></Link></div>
    </div>
    <div className="border-t border-cream/10"><div className="page-container flex flex-wrap justify-between gap-3 py-5 text-xs text-cream/50"><span>© 2026 DESAMICRO</span><span>Dibuat untuk cerita yang tumbuh bersama.</span></div></div>
  </footer>;
}

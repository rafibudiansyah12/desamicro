import Link from "next/link";

export function Navbar() {
  return <>
    <header className="sticky top-0 z-30 border-b border-beige/70 bg-cream/90 backdrop-blur-md"><nav className="relative mx-auto flex max-w-6xl items-center justify-center px-5 py-3 sm:min-h-[4.25rem]" aria-label="Navigasi utama">
      <Link href="/" className="font-serif text-2xl tracking-tight text-forest sm:absolute sm:left-5">DESAMICRO</Link>
      <div className="hidden items-center gap-1 rounded-full border border-beige/80 bg-white/60 p-1 text-xs font-semibold sm:flex sm:gap-2 sm:text-sm"><Link href="/" className="rounded-full px-3 py-2 text-brown transition hover:bg-beige/50 hover:text-forest">Beranda</Link><Link href="/pengalaman" className="rounded-full px-3 py-2 text-brown transition hover:bg-beige/50 hover:text-forest">Pengalaman</Link><Link href="/#cara-berkunjung" className="rounded-full px-3 py-2 text-brown transition hover:bg-beige/50 hover:text-forest">Cara kerja</Link><Link href="/#tentang" className="rounded-full px-3 py-2 text-brown transition hover:bg-beige/50 hover:text-forest">Tentang</Link></div>
      <Link href="/login" className="hidden rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition hover:bg-sage sm:absolute sm:right-5 sm:block">Masuk</Link>
    </nav></header>
    <nav className="mobile-bottom-nav fixed inset-x-3 bottom-3 z-40 flex items-center justify-around rounded-[1.35rem] border border-beige/80 bg-white/95 px-2 py-2 shadow-[0_14px_35px_rgba(52,76,58,.2)] backdrop-blur-md sm:hidden" aria-label="Navigasi mobile">
      <MobileNavItem href="/" label="Beranda" icon="home" active /><MobileNavItem href="/pengalaman" label="Pengalaman" icon="search" /><MobileNavItem href="/#tentang" label="Tentang" icon="info" /><MobileNavItem href="/login" label="Masuk" icon="user" />
    </nav>
  </>;
}

function MobileNavItem({ href, label, icon, active = false }: { href: string; label: string; icon: "home" | "search" | "info" | "user"; active?: boolean }) {
  return <Link href={href} className={`flex min-w-16 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[.65rem] font-semibold transition ${active ? "bg-forest text-cream" : "text-brown/65 hover:bg-beige/40 hover:text-forest"}`}>
    <span aria-hidden="true"><NavIcon icon={icon} /></span><span>{label}</span>
  </Link>;
}

function NavIcon({ icon }: { icon: "home" | "search" | "info" | "user" }) {
  if (icon === "home") return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" /><path d="M8 21v-6h8v6" /></svg>;
  if (icon === "search") return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>;
  if (icon === "info") return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M12 10v6M12 7.5v.1" /></svg>;
  return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8"><circle cx="12" cy="8" r="3.5" /><path d="M5 21a7 7 0 0 1 14 0" /></svg>;
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ExperienceCard } from "@/components/experience-card";
import { Navbar } from "@/components/navbar";
import { getHost } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) { const { id } = await params; const result = await getHost(id); return { title: result.data ? `${result.data.host.name} | DESAMICRO` : "Profil Host | DESAMICRO", description: result.data?.host.bio }; }

export default async function HostPage({ params }: Props) {
  const { id } = await params;
  const result = await getHost(id);
  if (result.error) return <><Navbar /><main className="min-h-screen bg-cream px-5 py-12 text-center"><h1 className="font-serif text-3xl text-forest">Profil belum bisa dimuat</h1><p className="mt-3 text-sm text-brown/70">{result.error}</p></main></>;
  if (!result.data) notFound();
  const { host, experiences } = result.data;
  return <><Navbar /><main className="min-h-screen bg-cream px-5 py-10 text-brown"><div className="mx-auto max-w-6xl"><Link href="/pengalaman" className="text-sm font-semibold text-forest">← Kembali ke pengalaman</Link><section className="mt-6 rounded-3xl border border-beige bg-white/60 p-6 sm:p-8"><div className="flex flex-col gap-5 sm:flex-row sm:items-center"><div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-sage text-3xl font-serif text-cream">{host.name.charAt(0)}</div><div><p className="text-sm font-semibold uppercase tracking-[0.15em] text-sage">Host desa</p><h1 className="mt-1 font-serif text-4xl text-forest">{host.name}</h1><p className="mt-1 text-sm">{host.village?.name} · {host.village?.district}</p></div></div><p className="mt-6 max-w-3xl leading-7">{host.bio}</p><div className="mt-5 grid gap-5 text-sm sm:grid-cols-2"><div><p className="font-semibold text-forest">Keahlian</p><p className="mt-1 text-brown/80">{host.skills.length ? host.skills.join(" · ") : "Belum diisi"}</p></div><div><p className="font-semibold text-forest">Bahasa</p><p className="mt-1 text-brown/80">{host.languages.length ? host.languages.join(" · ") : "Belum diisi"}</p></div></div></section><section className="mt-10"><h2 className="font-serif text-3xl text-forest">Pengalaman dari {host.name}</h2>{experiences.length === 0 ? <div className="mt-5 rounded-2xl border border-beige bg-white/60 p-6 text-sm text-brown/70">Belum ada pengalaman aktif.</div> : <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{experiences.map((experience) => <ExperienceCard key={experience.id} experience={experience} />)}</div>}</section></div></main></>;
}

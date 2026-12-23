import Link from "next/link";
import type { Experience } from "@/lib/types";
import { getExperiencePhotoUrl } from "@/lib/photo-url";

export function ExperienceCard({ experience }: { experience: Experience }) {
  const village = experience.host?.village?.name ?? "Desa";
  return <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-beige/80 bg-white/85 shadow-[0_14px_30px_rgba(81,69,56,.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(81,69,56,.13)]">
    <div className="relative flex h-52 shrink-0 items-center justify-center overflow-hidden bg-beige/60 text-center text-sm text-brown/70"><img src={getExperiencePhotoUrl(experience, experience.photos[0]?.url)} alt={`Foto ${experience.title}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-[.68rem] font-bold text-forest shadow-sm">{experience.category}</span></div>
    <div className="flex flex-1 flex-col p-5"><div className="flex items-center justify-between gap-3 text-xs text-brown/60"><span>{experience.duration_hours} jam pengalaman</span><span className="rounded-full bg-sage/15 px-2.5 py-1 font-semibold text-forest">Tersedia</span></div>
      <h2 className="mt-3 font-serif text-[1.55rem] leading-tight text-forest">{experience.title}</h2><p className="mt-2 text-sm text-brown/70">{experience.host?.name} · {village}</p><p className="mt-3 line-clamp-2 text-sm leading-6 text-brown/80">{experience.description}</p>
      <div className="mt-auto flex items-end justify-between gap-3 border-t border-beige/70 pt-5"><div><span className="block text-[.68rem] text-brown/55">Mulai dari</span><span className="mt-0.5 block text-xl font-bold text-forest">Rp{experience.price.toLocaleString("id-ID")}</span><span className="text-[.68rem] text-brown/55">per orang</span></div><Link href={`/pengalaman/${experience.slug}`} className="btn-primary shrink-0">Lihat detail <span className="ml-2">→</span></Link></div>
    </div></article>;
}

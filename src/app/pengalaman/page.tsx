import { ExperienceCard } from "@/components/experience-card";
import { ExperienceFilter } from "@/components/experience-filter";
import { Navbar } from "@/components/navbar";
import { getExperiences } from "@/lib/data";
import type { Experience } from "@/lib/types";

type SearchParams = Promise<{ q?: string; desa?: string; kategori?: string; durasi?: string; harga?: string; lokasi?: string }>;

function filterExperiences(items: Experience[], values: Awaited<SearchParams>) {
  const query = values.q?.toLowerCase().trim();
  const location = values.lokasi?.toLowerCase().trim();
  return items.filter((item) => {
    const village = item.host?.village;
    const searchable = [item.title, item.description, item.category, item.host?.name, village?.name].join(" ").toLowerCase();
    const locationText = [village?.name, village?.district, village?.province].join(" ").toLowerCase();
    return (!query || searchable.includes(query)) && (!values.desa || village?.name === values.desa) && (!values.kategori || item.category === values.kategori) && (!values.durasi || item.duration_hours === Number(values.durasi)) && (!values.harga || item.price <= Number(values.harga)) && (!location || locationText.includes(location));
  });
}

export default async function ExperiencesPage({ searchParams }: { searchParams: SearchParams }) {
  const values = await searchParams;
  const result = await getExperiences();
  const filtered = result.error ? [] : filterExperiences(result.data, values);
  return <><Navbar /><main className="page-shell px-5 py-12 text-brown"><div className="mx-auto max-w-6xl"><span className="eyebrow">Katalog pengalaman</span><h1 className="mt-3 font-serif text-5xl leading-tight text-forest">Pilih pengalamanmu.</h1><p className="mt-4 max-w-2xl leading-7 text-brown/70">Temukan aktivitas 2–4 jam yang dibawakan langsung oleh warga desa.</p><div className="mt-8"><ExperienceFilter experiences={result.data} values={values} /></div>
    {result.error ? <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">{result.error}</div> : filtered.length === 0 ? <div className="mt-8 rounded-2xl border border-beige bg-white/60 p-8 text-center"><p className="font-serif text-2xl text-forest">Tidak ada yang cocok</p><p className="mt-2 text-sm text-brown/70">Coba ubah kata kunci atau filter pencarian.</p></div> : <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((experience) => <ExperienceCard key={experience.id} experience={experience} />)}</div>}
  </div></main></>;
}

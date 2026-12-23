import type { Experience } from "@/lib/types";

type Props = { experiences: Experience[]; values: { q?: string; desa?: string; kategori?: string; durasi?: string; harga?: string; lokasi?: string } };
export function ExperienceFilter({ experiences, values }: Props) {
  const villages = [...new Set(experiences.map((item) => item.host?.village?.name).filter(Boolean))] as string[];
  const categories = [...new Set(experiences.map((item) => item.category))];
  return <form className="grid gap-4 rounded-[1.5rem] border border-beige/80 bg-white/75 p-5 shadow-[0_12px_30px_rgba(81,69,56,.05)] sm:grid-cols-2 lg:grid-cols-3" method="get">
    <label className="sm:col-span-2 lg:col-span-3"><span className="field-label mb-2">Cari pengalaman</span><input name="q" defaultValue={values.q} placeholder="Misalnya: membatik, kopi, kerajinan..." className="field" /></label>
    <label><span className="field-label mb-2">Desa</span><select name="desa" defaultValue={values.desa} className="field"><option value="">Semua desa</option>{villages.map((village) => <option key={village}>{village}</option>)}</select></label>
    <label><span className="field-label mb-2">Kategori</span><select name="kategori" defaultValue={values.kategori} className="field"><option value="">Semua kategori</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
    <label><span className="field-label mb-2">Durasi</span><select name="durasi" defaultValue={values.durasi} className="field"><option value="">Semua durasi</option><option value="2">2 jam</option><option value="3">3 jam</option><option value="4">4 jam</option></select></label>
    <label><span className="field-label mb-2">Harga maksimal</span><select name="harga" defaultValue={values.harga} className="field"><option value="">Semua harga</option><option value="50000">Rp50.000</option><option value="100000">Rp100.000</option><option value="150000">Rp150.000</option></select></label>
    <label><span className="field-label mb-2">Lokasi</span><input name="lokasi" defaultValue={values.lokasi} placeholder="Kabupaten / provinsi" className="field" /></label>
    <div className="flex items-end"><button className="btn-primary w-full" type="submit">Terapkan filter <span className="ml-2">→</span></button></div>
  </form>;
}

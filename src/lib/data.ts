import { createClient } from "@/lib/supabase/server";
import type { BookingStatus, Experience, HostSummary, Slot, Village } from "@/lib/types";

type Result<T> = { data: T; error: string | null };

const experienceSelect = `id,title,slug,category,description,learn,take_home,price,duration_hours,meeting_point,benefits,extra_hour_price,
  hosts!inner(id,name,bio,skills,languages,photo_url,villages(id,name,district,province,maps_url)),
  experience_photos(url,order),experience_reviews(rating,review,guest_name,created_at)`;

function normalizeExperience(row: Record<string, unknown>): Experience {
  const hostRow = (row.hosts ?? null) as Record<string, unknown> | null;
  const villageRow = (hostRow?.villages ?? null) as Village | null;
  return {
    id: String(row.id), title: String(row.title), slug: String(row.slug), category: String(row.category),
    description: String(row.description), learn: (row.learn ?? []) as string[], take_home: (row.take_home ?? []) as string[],
    price: Number(row.price), extra_hour_price: Number(row.extra_hour_price ?? 0), benefits: (row.benefits ?? []) as string[], duration_hours: Number(row.duration_hours), meeting_point: String(row.meeting_point),
    host: hostRow ? {
      id: String(hostRow.id), name: String(hostRow.name), bio: String(hostRow.bio ?? ""), skills: (hostRow.skills ?? []) as string[],
      languages: (hostRow.languages ?? []) as string[], photo_url: (hostRow.photo_url as string | null) ?? null, village: villageRow,
    } : null,
    photos: ((row.experience_photos ?? []) as { url: string; order: number }[]).sort((a, b) => a.order - b.order).slice(0, 3),
    rating_average: (() => { const ratings = (row.experience_reviews ?? []) as { rating: number }[]; return ratings.length ? ratings.reduce((sum, item) => sum + Number(item.rating), 0) / ratings.length : 0; })(),
    review_count: ((row.experience_reviews ?? []) as unknown[]).length,
    reviews: ((row.experience_reviews ?? []) as { rating: number; review: string; guest_name: string; created_at: string }[]).slice(0, 10),
  };
}

async function supabaseOrError() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || (!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY && !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)) {
    return { client: null, error: "Supabase belum dikonfigurasi. Isi .env.local terlebih dahulu." };
  }
  try { return { client: await createClient(), error: null }; }
  catch { return { client: null, error: "Koneksi ke Supabase gagal." }; }
}

export async function getExperiences(): Promise<Result<Experience[]>> {
  const { client, error } = await supabaseOrError();
  if (!client) return { data: [], error };
  const response = await client.from("experiences").select(experienceSelect).eq("status", "aktif").order("created_at", { ascending: false });
  if (response.error) return { data: [], error: "Pengalaman belum dapat dimuat." };
  return { data: (response.data as unknown as Record<string, unknown>[]).map(normalizeExperience), error: null };
}

export async function getExperience(slug: string): Promise<Result<(Experience & { slots: Slot[] }) | null>> {
  const { client, error } = await supabaseOrError();
  if (!client) return { data: null, error };
  const response = await client.from("experiences").select(`${experienceSelect},slots(id,starts_at,quota,booked_pax,is_blocked)`).eq("slug", slug).eq("status", "aktif").maybeSingle();
  if (response.error) return { data: null, error: "Detail pengalaman belum dapat dimuat." };
  if (!response.data) return { data: null, error: null };
  const row = response.data as unknown as Record<string, unknown>;
  return { data: { ...normalizeExperience(row), slots: (row.slots ?? []) as Slot[] }, error: null };
}

export async function getHost(id: string): Promise<Result<{ host: HostSummary; experiences: Experience[] } | null>> {
  const { client, error } = await supabaseOrError();
  if (!client) return { data: null, error };
  const hostResponse = await client.from("hosts").select("id,name,bio,skills,languages,photo_url,villages(id,name,district,province,maps_url)").eq("id", id).eq("status", "aktif").maybeSingle();
  if (hostResponse.error) return { data: null, error: "Profil host belum dapat dimuat." };
  if (!hostResponse.data) return { data: null, error: null };
  const hostRow = hostResponse.data as unknown as Record<string, unknown>;
  const host: HostSummary = { id: String(hostRow.id), name: String(hostRow.name), bio: String(hostRow.bio ?? ""), skills: (hostRow.skills ?? []) as string[], languages: (hostRow.languages ?? []) as string[], photo_url: (hostRow.photo_url as string | null) ?? null, village: (hostRow.villages as Village | null) };
  const experienceResponse = await client.from("experiences").select(experienceSelect).eq("host_id", id).eq("status", "aktif").order("created_at", { ascending: false });
  if (experienceResponse.error) return { data: { host, experiences: [] }, error: "Daftar pengalaman host belum dapat dimuat." };
  return { data: { host, experiences: (experienceResponse.data as unknown as Record<string, unknown>[]).map(normalizeExperience) }, error: null };
}

export async function getBookingStatus(token: string): Promise<Result<BookingStatus | null>> {
  const { client, error } = await supabaseOrError();
  if (!client) return { data: null, error };
  const response = await client.rpc("get_booking_status", { p_token: token }).maybeSingle();
  if (response.error) return { data: null, error: "Status booking belum dapat dimuat." };
  return { data: (response.data as BookingStatus | null), error: null };
}

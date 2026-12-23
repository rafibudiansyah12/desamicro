import { createClient } from "@/lib/supabase/server";

export async function getHostContext() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || (!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY && !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)) return null;
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;
    const { data: host } = await supabase.from("hosts").select("id,user_id,name,bio,skills,languages,phone,photo_url,villages(id,name)").eq("user_id", user.id).maybeSingle();
    if (!host) return null;
    const hostRow = host as unknown as Record<string, unknown>;
    const villageValue = hostRow.villages;
    const village = (Array.isArray(villageValue) ? villageValue[0] : villageValue) as { id: string; name: string } | null;
    return { supabase, user, host: { id: String(hostRow.id), user_id: String(hostRow.user_id), name: String(hostRow.name), bio: String(hostRow.bio ?? ""), skills: (hostRow.skills ?? []) as string[], languages: (hostRow.languages ?? []) as string[], phone: String(hostRow.phone ?? ""), photo_url: (hostRow.photo_url as string | null) ?? null, villages: village } };
  } catch { return null; }
}

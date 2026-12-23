import { createClient } from "@/lib/supabase/server";

export async function getAdminContext() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || (!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY && !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)) return null;
  try { const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); if (!user || user.app_metadata?.role !== "admin") return null; return { supabase, user }; } catch { return null; }
}

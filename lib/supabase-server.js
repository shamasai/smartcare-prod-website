import { createClient } from "@supabase/supabase-js";

// Server-side Supabase client (no session persistence)
// Uses env vars with hardcoded fallbacks for build compatibility
export function getSupabaseServer() {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    "https://itelvvaretjpaveepvxd.supabase.co";
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "sb_publishable_bMlnOr-kakopb8Rf7JmEiQ_4n-JKhIv";

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false },
  });
}

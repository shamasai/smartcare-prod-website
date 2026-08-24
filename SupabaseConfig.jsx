import { createClient } from "@supabase/supabase-js";

const SupabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://itelvvaretjpaveepvxd.supabase.co";
const SupbaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_bMlnOr-kakopb8Rf7JmEiQ_4n-JKhIv";

const supabase = createClient(SupabaseUrl, SupbaseAnonKey);

export default supabase;

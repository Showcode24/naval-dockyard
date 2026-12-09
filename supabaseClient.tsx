// supabaseClient.tsx or supabase.ts
import { createClient } from '@supabase/supabase-js';

// createClient throws when the URL is missing, which would fail the whole build.
// Fall back to placeholders so the site still builds; Supabase calls then fail at runtime.
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  console.warn("Supabase environment variables are not set");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

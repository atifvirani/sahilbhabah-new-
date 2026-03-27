import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Missing Supabase configuration exactly like 'VITE_SUPABASE_URL' and 'VITE_SUPABASE_ANON_KEY'. Please create a .env file.");
}

export const supabase = createClient(supabaseUrl || "", supabaseAnonKey || "");

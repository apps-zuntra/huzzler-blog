// src/utils/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

// Production and Live fallback credentials
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || "https://popjszqiyjqbqimyscpi.supabase.co";

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "sb_publishable_ys-E0LQhs3yY7G7_NsWtJA_rUxS0Wf5";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
export const initError = null;
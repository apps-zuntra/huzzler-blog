// src/utils/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

// Production and Live fallback credentials
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || "https://udcfajohgxsjzhsljata.supabase.co";

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVkY2Zham9oZ3hzanpoc2xqYXRhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5NzUwODAsImV4cCI6MjA5NjU1MTA4MH0.sJDJzpYMDoDAjnFJQsd8ovyKJQshXgz_xwggxr-uwAI";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
export const initError = null;
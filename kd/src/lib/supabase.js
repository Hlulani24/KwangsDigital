import { createClient } from "@supabase/supabase-js";
import { envVar, cleanSupabaseUrl } from "./env.js";

const rawUrl = envVar("VITE_SUPABASE_URL");
const key = envVar("VITE_SUPABASE_ANON_KEY");

const { url, error: urlError } = cleanSupabaseUrl(rawUrl);

// Set when the keys were provided but can't be used. The site then shows a clear message instead of a blank page.
export const CONFIG_ERROR =
  urlError || (rawUrl && !key ? "VITE_SUPABASE_ANON_KEY is missing. Paste the anon / publishable key from Supabase → Project Settings → API Keys." : "") || (!rawUrl && key ? "VITE_SUPABASE_URL is missing." : "");

export const IS_SUPABASE = Boolean(url && key && !CONFIG_ERROR);

let client = null;
if (IS_SUPABASE) {
  try {
    client = createClient(url, key);
  } catch (e) {
    console.error("Supabase setup failed:", e);
  }
}
export const supabase = client;

// True while no database is connected: data lives only in this browser.
export const IS_DEMO = !IS_SUPABASE && !CONFIG_ERROR;

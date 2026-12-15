// Reads a build-time setting and forgives common copy/paste slips:
// spaces, surrounding quote marks, or "KEY=value" pasted into the value box.
export function envVar(name) {
  let v = String(import.meta.env[name] ?? "").trim();
  v = v.replace(new RegExp(`^${name}\\s*=\\s*`), "").trim();
  v = v.replace(/^["'`]+|["'`]+$/g, "").trim();
  return v;
}

/** Tidies a Supabase project URL. Returns { url, error }. */
export function cleanSupabaseUrl(raw) {
  if (!raw) return { url: "", error: "" };
  let u = raw.replace(/\s+/g, "");
  if (!/^https?:\/\//i.test(u)) u = `https://${u}`;
  u = u.replace(/\/+$/, "").replace(/\/(rest|auth)\/v1.*$/i, "").replace(/\/+$/, "");
  u = u.replace(/\.supabase\.com$/i, ".supabase.co"); // project URLs always end in .co
  try {
    const parsed = new URL(u);
    if (!parsed.hostname.includes(".")) throw new Error("no domain");
    return { url: parsed.origin, error: "" };
  } catch {
    return { url: "", error: `VITE_SUPABASE_URL isn't a valid address. It should look like https://abcdxyz.supabase.co (ends in .co, no spaces).` };
  }
}

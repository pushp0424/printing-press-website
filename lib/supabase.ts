import { createClient } from "@supabase/supabase-js";

export type Inquiry = { id?: string; name: string; email: string; phone?: string; company?: string; service: string; quantity?: string; budget?: string; message: string; status?: string; source?: string; created_at?: string; };
export type GalleryImage = { id?: string; title: string; category: string; image_url: string; description?: string; featured?: boolean; created_at?: string; };

function getUrl() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) throw new Error("NEXT_PUBLIC_SUPABASE_URL is not configured.");
  return url;
}

export function getSupabase() {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!key) throw new Error("NEXT_PUBLIC_SUPABASE_ANON_KEY is not configured.");
  return createClient(getUrl(), key);
}

export function getSupabaseAdmin() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not configured.");
  return createClient(getUrl(), key);
}

export function isAdminPasscode(passcode: string | null) {
  const expected = process.env.ADMIN_PASSCODE || "admin";
  return Boolean(passcode && passcode === expected);
}

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { QuoteRequestInput } from "@/lib/quote-schema";

export function isQuoteBackendConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.RESEND_API_KEY &&
      process.env.RESEND_FROM_EMAIL,
  );
}

export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getSupabasePublicServerClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function insertQuoteRequest(
  payload: QuoteRequestInput,
): Promise<{ id: string } | { error: string }> {
  const admin = getSupabaseAdminClient();
  if (admin) {
    const { data, error } = await admin
      .from("quote_requests")
      .insert({
        name: payload.name,
        school: payload.school,
        email: payload.email,
        role: payload.role,
        workshop_category: payload.workshop_category,
        selected_workshops: payload.selected_workshops,
        consent_accepted: true,
      })
      .select("id")
      .single();

    if (error || !data?.id) {
      return { error: "No pudimos registrar su solicitud. Intente nuevamente." };
    }

    return { id: String(data.id) };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return { error: "No pudimos registrar su solicitud. Intente nuevamente." };
  }

  const response = await fetch(`${url}/functions/v1/submit-quote`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
    body: JSON.stringify(payload),
  });

  const result = (await response.json()) as { ok?: boolean; id?: string };
  if (!response.ok || !result.ok || !result.id) {
    return { error: "No pudimos registrar su solicitud. Intente nuevamente." };
  }

  return { id: result.id };
}

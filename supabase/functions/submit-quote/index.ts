import { createClient } from "npm:@supabase/supabase-js@2";

const CATEGORIES = [
  "Talleres para Docentes",
  "Talleres para Apoderados",
  "Talleres para Estudiantes",
];

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return json({ ok: false, error: "Method not allowed" }, 405);
  }

  const apiKey = req.headers.get("apikey") ?? "";
  if (!apiKey) {
    return json({ ok: false, error: "Missing API key" }, 401);
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  const name = String(body.name ?? "").trim();
  const school = String(body.school ?? "").trim();
  const email = String(body.email ?? "").trim();
  const role = String(body.role ?? "").trim();
  const workshopCategory = String(body.workshop_category ?? "").trim();
  const selected = Array.isArray(body.selected_workshops)
    ? [
        ...new Set(
          body.selected_workshops
            .map((item) => String(item).trim())
            .filter(Boolean),
        ),
      ]
    : [];
  const consent = body.consent_accepted === true;

  if (
    name.length < 2 ||
    school.length < 2 ||
    !email.includes("@") ||
    ![
      "Encargado/a de Convivencia",
      "Directivo / Orientación",
      "Centro de Padres (CPA)",
      "Docente",
      "Apoderado",
      "Otro",
    ].includes(role) ||
    !CATEGORIES.includes(workshopCategory) ||
    selected.length < 1 ||
    !consent
  ) {
    return json({ ok: false, error: "Invalid quote payload" }, 400);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRole = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRole) {
    return json({ ok: false, error: "Server is not configured" }, 500);
  }

  const admin = createClient(supabaseUrl, serviceRole, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: workshops, error: workshopError } = await admin
    .from("workshops")
    .select("title")
    .eq("is_active", true)
    .eq("category", workshopCategory);

  if (workshopError) {
    return json({ ok: false, error: "Could not validate workshops" }, 502);
  }

  const allowed = new Set((workshops ?? []).map((row) => String(row.title)));
  if (selected.some((title) => !allowed.has(title))) {
    return json({ ok: false, error: "Unknown workshop selection" }, 400);
  }

  const { data, error } = await admin
    .from("quote_requests")
    .insert({
      name,
      school,
      email,
      role,
      workshop_category: workshopCategory,
      selected_workshops: selected,
      consent_accepted: true,
    })
    .select("id")
    .single();

  if (error || !data?.id) {
    return json({ ok: false, error: "Could not save quote request" }, 502);
  }

  return json({ ok: true, id: data.id });
});

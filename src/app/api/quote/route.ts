import { Resend } from "resend";
import {
  SAMPLE_WORKSHOPS,
  isWorkshopCategory,
} from "@/data/workshops-catalog";
import { formatChileDateTime } from "@/lib/chile-time";
import { escapeHtml } from "@/lib/escape-html";
import { quoteRequestSchema } from "@/lib/quote-schema";
import {
  getSupabaseAdminClient,
  getSupabasePublicServerClient,
  insertQuoteRequest,
  isQuoteBackendConfigured,
} from "@/lib/supabase/admin";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const hits = new Map<string, number[]>();

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function refuseCrossSite(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  return Boolean(site && site !== "same-origin" && site !== "none");
}

function notificationHtml(input: {
  name: string;
  school: string;
  email: string;
  role: string;
  workshop_category: string;
  selected_workshops: string[];
  consent_accepted: boolean;
  submittedAt: string;
}): string {
  const workshops = input.selected_workshops
    .map((title) => `<li>${escapeHtml(title)}</li>`)
    .join("");

  return `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #1E293B; line-height: 1.6;">
      <h1 style="color: #0F2A44; font-size: 20px;">Nueva solicitud de cotización</h1>
      <p><strong>Nombre:</strong> ${escapeHtml(input.name)}</p>
      <p><strong>Colegio:</strong> ${escapeHtml(input.school)}</p>
      <p><strong>Email:</strong> ${escapeHtml(input.email)}</p>
      <p><strong>Soy:</strong> ${escapeHtml(input.role)}</p>
      <p><strong>Categoría elegida:</strong> ${escapeHtml(input.workshop_category)}</p>
      <p><strong>Talleres seleccionados:</strong></p>
      <ul>${workshops}</ul>
      <p><strong>Consentimiento aceptado:</strong> ${input.consent_accepted ? "Sí" : "No"}</p>
      <p><strong>Fecha y hora (Chile):</strong> ${escapeHtml(input.submittedAt)}</p>
    </div>
  `;
}

export async function POST(request: Request) {
  if (refuseCrossSite(request)) {
    return Response.json(
      { ok: false, error: "Solicitud no permitida." },
      { status: 403 },
    );
  }

  if (isRateLimited(clientIp(request))) {
    return Response.json(
      {
        ok: false,
        error: "Ha enviado demasiadas solicitudes. Intente nuevamente más tarde.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "El formulario enviado no es válido." },
      { status: 400 },
    );
  }

  const parsed = quoteRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Revise los datos del formulario.",
      },
      { status: 400 },
    );
  }

  const payload = parsed.data;
  const catalogClient =
    getSupabaseAdminClient() ?? getSupabasePublicServerClient();

  let allowedTitles: string[] = [];
  if (catalogClient) {
    const { data, error } = await catalogClient
      .from("workshops")
      .select("title, category, is_active")
      .eq("is_active", true)
      .eq("category", payload.workshop_category);

    if (error) {
      return Response.json(
        {
          ok: false,
          error: "No pudimos validar los talleres seleccionados.",
        },
        { status: 502 },
      );
    }

    allowedTitles = (data ?? []).map((row) => String(row.title));
  } else {
    allowedTitles = SAMPLE_WORKSHOPS.filter(
      (workshop) => workshop.category === payload.workshop_category,
    ).map((workshop) => workshop.title);
  }

  const invalidSelection = payload.selected_workshops.some(
    (title) => !allowedTitles.includes(title),
  );
  if (
    invalidSelection ||
    !isWorkshopCategory(payload.workshop_category) ||
    new Set(payload.selected_workshops).size !== payload.selected_workshops.length
  ) {
    return Response.json(
      {
        ok: false,
        error: "La selección de talleres no coincide con el catálogo disponible.",
      },
      { status: 400 },
    );
  }

  if (!isQuoteBackendConfigured()) {
    return Response.json({ ok: true, demo: true });
  }

  const inserted = await insertQuoteRequest(payload);
  if ("error" in inserted) {
    return Response.json(
      {
        ok: false,
        error: inserted.error,
      },
      { status: 502 },
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const submittedAt = formatChileDateTime();
  const notifyEmail = process.env.RESEND_NOTIFY_EMAIL || "jdiaz@dreamco.cl";
  const { error: emailError } = await resend.emails.send(
    {
      from: process.env.RESEND_FROM_EMAIL as string,
      to: [notifyEmail],
      replyTo: payload.email,
      subject: `Nueva solicitud de cotización - ${payload.school} (${payload.role})`,
      html: notificationHtml({
        ...payload,
        submittedAt,
      }),
    },
    { idempotencyKey: `quote-request/${inserted.id}` },
  );

  if (emailError) {
    console.error("Quote notification email failed", {
      quoteId: inserted.id,
      message: emailError.message,
    });
  }

  return Response.json({ ok: true });
}

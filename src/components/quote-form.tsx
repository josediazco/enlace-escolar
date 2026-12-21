"use client";

import { useEffect, useMemo, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  SAMPLE_WORKSHOPS,
  WORKSHOP_CATEGORIES,
  isWorkshopCategory,
  workshopsByCategory,
  type Workshop,
  type WorkshopCategory,
} from "@/data/workshops-catalog";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import { trackQuoteSubmitSuccess } from "@/lib/analytics";
import { QUOTE_ROLES, quoteRequestSchema } from "@/lib/quote-schema";

type FormState = {
  name: string;
  school: string;
  email: string;
  role: string;
  workshop_category: string;
  selected_workshops: string[];
  consent_accepted: boolean;
};

const INITIAL_STATE: FormState = {
  name: "",
  school: "",
  email: "",
  role: "",
  workshop_category: "",
  selected_workshops: [],
  consent_accepted: false,
};

export function QuoteForm({
  defaultCategory,
  preselectedWorkshop,
  preselectNonce = 0,
}: {
  defaultCategory?: WorkshopCategory;
  preselectedWorkshop?: string;
  preselectNonce?: number;
}) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    workshop_category: defaultCategory ?? "",
  });
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [usingSampleData, setUsingSampleData] = useState(false);
  const [loadingWorkshops, setLoadingWorkshops] = useState(true);
  const [workshopError, setWorkshopError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [demoMode, setDemoMode] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadWorkshops() {
      setLoadingWorkshops(true);
      setWorkshopError(null);

      const client = getSupabaseBrowserClient();
      if (!client) {
        if (!cancelled) {
          setWorkshops(SAMPLE_WORKSHOPS);
          setUsingSampleData(true);
          setLoadingWorkshops(false);
        }
        return;
      }

      const { data, error } = await client
        .from("workshops")
        .select("id, category, title, is_active, display_order")
        .eq("is_active", true)
        .order("display_order", { ascending: true });

      if (cancelled) return;

      if (error || !data) {
        setWorkshops(SAMPLE_WORKSHOPS);
        setUsingSampleData(true);
        setWorkshopError(
          "No pudimos cargar el catálogo desde Supabase. Mostramos el listado de referencia.",
        );
        setLoadingWorkshops(false);
        return;
      }

      const parsed = data.filter(
        (row): row is Workshop =>
          typeof row.id === "string" &&
          typeof row.title === "string" &&
          typeof row.category === "string" &&
          isWorkshopCategory(row.category),
      );

      setWorkshops(parsed);
      setUsingSampleData(false);
      setLoadingWorkshops(false);
    }

    void loadWorkshops();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!defaultCategory || !preselectedWorkshop) return;
    setForm((current) => {
      const sameCategory = current.workshop_category === defaultCategory;
      const alreadySelected =
        sameCategory && current.selected_workshops.includes(preselectedWorkshop);
      if (alreadySelected) return current;
      return {
        ...current,
        workshop_category: defaultCategory,
        selected_workshops: sameCategory
          ? [...current.selected_workshops, preselectedWorkshop]
          : [preselectedWorkshop],
      };
    });
    setFieldErrors((current) => {
      const next = { ...current };
      delete next.workshop_category;
      delete next.selected_workshops;
      return next;
    });
  }, [defaultCategory, preselectedWorkshop, preselectNonce]);

  const visibleWorkshops = useMemo(() => {
    if (!isWorkshopCategory(form.workshop_category)) return [];
    return workshopsByCategory(workshops, form.workshop_category);
  }, [form.workshop_category, workshops]);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function handleCategoryChange(value: string | null) {
    const nextCategory = value ?? "";
    setForm((current) => ({
      ...current,
      workshop_category: nextCategory,
      selected_workshops: [],
    }));
    setFieldErrors((current) => {
      const next = { ...current };
      delete next.workshop_category;
      delete next.selected_workshops;
      return next;
    });
  }

  function toggleWorkshop(title: string, checked: boolean) {
    setForm((current) => {
      const selected = checked
        ? [...current.selected_workshops, title]
        : current.selected_workshops.filter((item) => item !== title);
      return { ...current, selected_workshops: selected };
    });
    setFieldErrors((current) => {
      const next = { ...current };
      delete next.selected_workshops;
      return next;
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const parsed = quoteRequestSchema.safeParse({
      ...form,
      consent_accepted: form.consent_accepted ? true : false,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        demo?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setSubmitError(
          payload.error ??
            "No pudimos enviar su solicitud. Intente nuevamente en unos minutos.",
        );
        return;
      }

      trackQuoteSubmitSuccess(
        parsed.data.workshop_category,
        parsed.data.selected_workshops.length,
      );
      setDemoMode(Boolean(payload.demo));
      setSubmitted(true);
    } catch {
      setSubmitError(
        "No pudimos enviar su solicitud. Revise su conexión e intente nuevamente.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-[#0F2A44]/8">
        <p className="text-lg leading-8 text-[#0F2A44]">
          Gracias por su solicitud, en unos minutos le enviaremos su cotización
          por email.
        </p>
        {demoMode ? (
          <p className="mt-4 text-sm leading-6 text-[#1E293B]/70">
            La solicitud se recibió en modo de demostración porque el envío de
            correo aún no está activo en este entorno.
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#0F2A44]/8 sm:p-8"
      noValidate
    >
      {usingSampleData ? (
        <p className="mb-6 rounded-xl bg-[#F8FAFC] px-4 py-3 text-sm leading-6 text-[#1E293B]/80">
          Estamos mostrando el catálogo de referencia mientras se completa la
          conexión con la base de datos.
        </p>
      ) : null}
      {workshopError ? (
        <p className="mb-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {workshopError}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" error={fieldErrors.name} htmlFor="name">
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className="h-11 rounded-xl"
            aria-invalid={Boolean(fieldErrors.name)}
          />
        </Field>
        <Field label="Colegio" error={fieldErrors.school} htmlFor="school">
          <Input
            id="school"
            name="school"
            autoComplete="organization"
            value={form.school}
            onChange={(event) => updateField("school", event.target.value)}
            className="h-11 rounded-xl"
            aria-invalid={Boolean(fieldErrors.school)}
          />
        </Field>
        <Field
          label="Email de contacto"
          error={fieldErrors.email}
          htmlFor="email"
        >
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="h-11 rounded-xl"
            aria-invalid={Boolean(fieldErrors.email)}
          />
        </Field>
        <Field label="Soy" error={fieldErrors.role} htmlFor="role">
          <Select
            value={form.role || null}
            onValueChange={(value) => updateField("role", value ?? "")}
          >
            <SelectTrigger
              id="role"
              className="h-11 w-full rounded-xl"
              aria-invalid={Boolean(fieldErrors.role)}
            >
              <SelectValue placeholder="Seleccione una opción" />
            </SelectTrigger>
            <SelectContent align="start" alignItemWithTrigger={false}>
              {QUOTE_ROLES.map((role) => (
                <SelectItem key={role} value={role}>
                  {role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <div className="mt-5">
        <Field
          label="Talleres"
          error={fieldErrors.workshop_category}
          htmlFor="workshop_category"
        >
          <Select
            value={form.workshop_category || null}
            onValueChange={handleCategoryChange}
          >
            <SelectTrigger
              id="workshop_category"
              className="h-11 w-full rounded-xl"
              aria-invalid={Boolean(fieldErrors.workshop_category)}
            >
              <SelectValue placeholder="Seleccione una categoría" />
            </SelectTrigger>
            <SelectContent align="start" alignItemWithTrigger={false}>
              {WORKSHOP_CATEGORIES.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      {form.workshop_category ? (
        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-[#0F2A44]">
            Seleccione uno o más talleres
          </legend>
          <p className="mt-1 text-sm text-[#1E293B]/70">
            Si cambia de categoría, la selección anterior se limpia.
          </p>
          {loadingWorkshops ? (
            <p className="mt-4 text-sm text-[#1E293B]/70">Cargando talleres…</p>
          ) : visibleWorkshops.length === 0 ? (
            <p className="mt-4 text-sm text-[#1E293B]/70">
              No hay talleres activos en esta categoría.
            </p>
          ) : (
            <div className="mt-4 grid gap-2 rounded-xl bg-[#F8FAFC] p-3">
              {visibleWorkshops.map((workshop) => {
                const checked = form.selected_workshops.includes(workshop.title);
                return (
                  <label
                    key={workshop.id}
                    className="flex cursor-pointer items-start gap-3 rounded-xl bg-white px-3 py-2.5 ring-1 ring-[#0F2A44]/6"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(value) =>
                        toggleWorkshop(workshop.title, value === true)
                      }
                      className="mt-0.5"
                    />
                    <span className="text-sm leading-6 text-[#1E293B]">
                      {workshop.title}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
          {fieldErrors.selected_workshops ? (
            <p className="mt-2 text-sm text-destructive">
              {fieldErrors.selected_workshops}
            </p>
          ) : null}
        </fieldset>
      ) : null}

      <label className="mt-6 flex items-start gap-3">
        <Checkbox
          checked={form.consent_accepted}
          onCheckedChange={(value) =>
            updateField("consent_accepted", value === true)
          }
          className="mt-1"
          aria-invalid={Boolean(fieldErrors.consent_accepted)}
        />
        <span className="text-sm leading-6 text-[#1E293B]/85">
          Autorizo a Enlace Escolar a tratar mis datos para responder esta
          solicitud y enviarme información sobre novedades en normativa
          educacional. Puedo darme de baja en cualquier momento.
        </span>
      </label>
      {fieldErrors.consent_accepted ? (
        <p className="mt-2 text-sm text-destructive">
          {fieldErrors.consent_accepted}
        </p>
      ) : null}

      {submitError ? (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {submitError}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={submitting}
        className="mt-6 h-12 w-full rounded-xl bg-[#1E6F6D] text-base text-white hover:bg-[#185c5a] sm:w-auto sm:px-8"
      >
        {submitting ? (
          <>
            <LoaderCircle className="size-4 animate-spin" />
            Enviando solicitud…
          </>
        ) : (
          "Generar cotización"
        )}
      </Button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor} className="text-[#0F2A44]">
        {label}
      </Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}

export function QuoteSection({
  defaultCategory,
  preselectedWorkshop,
  preselectNonce,
}: {
  defaultCategory?: WorkshopCategory;
  preselectedWorkshop?: string;
  preselectNonce?: number;
} = {}) {
  return (
    <section
      id="cotizar"
      className="scroll-mt-24 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div id="contacto" className="mx-auto max-w-3xl scroll-mt-24 px-4 sm:px-6">
        <p className="text-sm font-semibold tracking-[0.16em] text-[#1E6F6D] uppercase">
          Contacto
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2A44] sm:text-4xl">
          Generar Cotización
        </h2>
        <p className="mt-4 text-[15px] leading-7 text-[#1E293B]/80">
          Complete el formulario y le enviaremos una propuesta según los talleres
          seleccionados para su comunidad educativa.
        </p>
        <div className="mt-8">
          <QuoteForm
            defaultCategory={defaultCategory}
            preselectedWorkshop={preselectedWorkshop}
            preselectNonce={preselectNonce}
          />
        </div>
      </div>
    </section>
  );
}

// Keep category type referenced for future catalog filters.
export type { WorkshopCategory };

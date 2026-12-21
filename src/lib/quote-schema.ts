import { z } from "zod";
import { WORKSHOP_CATEGORIES } from "@/data/workshops-catalog";

export const quoteRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ingrese su nombre.")
    .max(120, "El nombre es demasiado largo."),
  school: z
    .string()
    .trim()
    .min(2, "Ingrese el nombre del colegio.")
    .max(160, "El nombre del colegio es demasiado largo."),
  email: z
    .string()
    .trim()
    .email("Ingrese un email de contacto válido.")
    .max(160, "El email es demasiado largo."),
  role: z.enum(["Docente", "Apoderado"], {
    error: "Seleccione si es docente o apoderado.",
  }),
  workshop_category: z.enum(WORKSHOP_CATEGORIES, {
    error: "Seleccione una categoría de talleres.",
  }),
  selected_workshops: z
    .array(z.string().trim().min(1))
    .min(1, "Seleccione al menos un taller."),
  consent_accepted: z.literal(true, {
    error: "Debe autorizar el tratamiento de sus datos para enviar la solicitud.",
  }),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;

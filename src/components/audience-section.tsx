import { ArrowRight, GraduationCap, Users, HeartHandshake } from "lucide-react";
import { TrackedQuoteLink } from "@/components/analytics-events";
import type { QuoteClickOrigin } from "@/lib/analytics";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AUDIENCES = [
  {
    title: "Talleres para Docentes",
    href: "/talleres-para-docentes",
    origin: "card_docentes" as QuoteClickOrigin,
    icon: GraduationCap,
    description:
      "Talleres presenciales docentes de convivencia escolar, con actualización normativa (Ley N° 21.809, Aula Segura, Ley TEA, Ley Karin), mediación y gestión de aula.",
  },
  {
    title: "Talleres para Apoderados",
    href: "/talleres-para-apoderados",
    origin: "card_apoderados" as QuoteClickOrigin,
    icon: Users,
    description:
      "Talleres para apoderados y centro de padres (CPA): prevención, uso responsable de tecnologías, normas del colegio y crianza respetuosa.",
  },
  {
    title: "Talleres para Estudiantes",
    href: "/talleres-para-estudiantes",
    origin: "card_estudiantes" as QuoteClickOrigin,
    icon: HeartHandshake,
    description:
      "Talleres para estudiantes de prevención de violencia escolar: buen trato, relaciones saludables, autocuidado digital y proyecto de vida.",
  },
] as const;

export function AudienceSection() {
  return (
    <section id="talleres" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.16em] text-[#1E6F6D] uppercase">
            Oferta formativa
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2A44] sm:text-4xl">
            Talleres que dejan capacidades instaladas
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-[#1E293B]/80">
            Talleres socioeducativos para colegios en Chile, orientados al
            cumplimiento normativo Ley 21.809 y a una mejor convivencia escolar.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {AUDIENCES.map((audience) => {
            const Icon = audience.icon;
            return (
              <Card
                key={audience.title}
                className="flex h-full flex-col rounded-2xl border-0 bg-[#F8FAFC] py-6 shadow-sm ring-1 ring-[#0F2A44]/8"
              >
                <CardHeader className="gap-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#0F2A44] text-white">
                    <Icon className="size-6" />
                  </div>
                  <CardTitle className="text-xl text-[#0F2A44]">
                    {audience.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <p className="text-[15px] leading-7 text-[#1E293B]/80">
                    {audience.description}
                  </p>
                  <TrackedQuoteLink
                    href={audience.href}
                    origin={audience.origin}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1E6F6D] transition hover:text-[#185c5a]"
                  >
                    Más información
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </TrackedQuoteLink>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

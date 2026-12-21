import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Noticias de convivencia y talleres | Enlace Escolar",
  description:
    "Novedades de Enlace Escolar sobre convivencia escolar, el cumplimiento normativo Ley 21.809 y talleres socioeducativos para colegios en Chile.",
  path: "/noticias",
});

const ARTICLES = [
  {
    date: "Marzo 2026",
    title: "Ley N° 21.809: lo que los colegios deben documentar",
    excerpt:
      "Las orientaciones del MINEDUC y la SUPEREDUC recuerdan que, para efectos del Plan de Gestión de la Convivencia, lo que no está documentado no ocurrió. Por eso cada taller incluye un dossier de evidencia.",
  },
  {
    date: "Abril 2026",
    title: "Talleres para equipos docentes y Centros de Padres",
    excerpt:
      "Durante el año escolar acompañamos a colegios particulares pagados de Santiago con jornadas para docentes, apoderados y estudiantes, enfocadas en buen trato, mediación y actualización normativa.",
  },
  {
    date: "Mayo 2026",
    title: "Aula Segura, Ley TEA y Ley Karin en la práctica diaria",
    excerpt:
      "Nuestros talleres para docentes traducen la normativa vigente en procedimientos claros, protocolos exigibles y herramientas de gestión de aula.",
  },
] as const;

export default function NewsPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-[#F8FAFC] pt-16">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold tracking-[0.16em] text-[#1E6F6D] uppercase">
            Actualidad
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#0F2A44]">
            Noticias
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[#1E293B]/80">
            Novedades sobre convivencia escolar, cumplimiento normativo y el
            trabajo de Enlace Escolar con comunidades educativas de Santiago.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ARTICLES.map((article) => (
              <article
                key={article.title}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#0F2A44]/8"
              >
                <p className="text-sm font-medium text-[#1E6F6D]">{article.date}</p>
                <h2 className="mt-3 text-xl font-semibold text-[#0F2A44]">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#1E293B]/80">
                  {article.excerpt}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

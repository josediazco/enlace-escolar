import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Talleres presenciales docentes convivencia | Enlace Escolar",
  description:
    "Talleres presenciales para docentes en Chile: Reglamento Interno, Ley TEA, Aula Segura, Ley Karin y Ley N° 21.809, con foco en convivencia escolar.",
  path: "/talleres-para-docentes",
});

export default function TalleresParaDocentesPage() {
  return (
    <CatalogPage
      category="Talleres para Docentes"
      audience="Docentes"
      path="/talleres-para-docentes"
      lead="Talleres presenciales docentes de convivencia escolar para actualizar el Reglamento Interno, la Ley TEA, Aula Segura, la Ley Karin y la Ley N° 21.809."
    />
  );
}

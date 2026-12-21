import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Talleres estudiantes prevención violencia | Enlace Escolar",
  description:
    "Jornadas presenciales para estudiantes sobre buen trato, prevención de violencia escolar, responsabilidad penal adolescente y autocuidado digital.",
  path: "/talleres-para-estudiantes",
});

export default function TalleresParaEstudiantesPage() {
  return (
    <CatalogPage
      category="Talleres para Estudiantes"
      audience="Estudiantes"
      path="/talleres-para-estudiantes"
      lead="Talleres para estudiantes de prevención de violencia escolar: jornadas presenciales sobre buen trato, responsabilidad penal adolescente y autocuidado digital."
    />
  );
}

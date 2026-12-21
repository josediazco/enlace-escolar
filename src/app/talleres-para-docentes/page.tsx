import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog-page";

export const metadata: Metadata = {
  title: "Talleres para Docentes | Enlace Escolar",
  description:
    "Catálogo de talleres presenciales para equipos docentes: normativa, protocolos y gestión de la convivencia educativa.",
};

export default function TalleresParaDocentesPage() {
  return (
    <CatalogPage
      category="Talleres para Docentes"
      audience="Docentes"
      lead="Jornadas presenciales para actualizar la práctica normativa, los protocolos obligatorios y la gestión de aula."
    />
  );
}

import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog-page";

export const metadata: Metadata = {
  title: "Talleres para Apoderados | Enlace Escolar",
  description:
    "Catálogo de talleres presenciales para familias y Centros de Padres sobre convivencia, prevención y acompañamiento.",
};

export default function TalleresParaApoderadosPage() {
  return (
    <CatalogPage
      category="Talleres para Apoderados"
      audience="Apoderados"
      lead="Jornadas presenciales para familias y Centros de Padres sobre convivencia, prevención y acompañamiento escolar."
    />
  );
}

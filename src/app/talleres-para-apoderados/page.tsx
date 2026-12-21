import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Talleres para apoderados centro de padres | Enlace Escolar",
  description:
    "Talleres presenciales para familias y Centros de Padres (CPA) en Chile: prevención, uso del celular y normas del colegio para una mejor convivencia.",
  path: "/talleres-para-apoderados",
});

export default function TalleresParaApoderadosPage() {
  return (
    <CatalogPage
      category="Talleres para Apoderados"
      audience="Apoderados"
      path="/talleres-para-apoderados"
      lead="Talleres para apoderados y centro de padres: jornadas presenciales sobre prevención, uso del celular y normas del colegio."
    />
  );
}

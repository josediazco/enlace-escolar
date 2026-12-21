import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog-page";

export const metadata: Metadata = {
  title: "Talleres para Estudiantes | Enlace Escolar",
  description:
    "Catálogo de talleres presenciales para estudiantes sobre buen trato, autocuidado y convivencia escolar.",
};

export default function TalleresParaEstudiantesPage() {
  return (
    <CatalogPage
      category="Talleres para Estudiantes"
      audience="Estudiantes"
      lead="Jornadas presenciales y participativas sobre buen trato, autocuidado y convivencia para estudiantes."
    />
  );
}

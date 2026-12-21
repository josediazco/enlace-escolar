import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { CopyrightYear } from "@/components/copyright-year";

const WORKSHOP_LINKS = [
  { href: "/talleres-para-docentes", label: "Talleres para Docentes" },
  { href: "/talleres-para-apoderados", label: "Talleres para Apoderados" },
  { href: "/talleres-para-estudiantes", label: "Talleres para Estudiantes" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-[#0F2A44] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark className="size-9" />
            <h2 className="text-lg font-semibold">Enlace Escolar</h2>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            Talleres socioeducativos para colegios en Chile, con cumplimiento
            normativo y una mejor convivencia escolar.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Certificaciones</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>Superintendencia de Educación</li>
            <li>Agencia de Calidad de la Educación</li>
            <li>UNICEF Agora</li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Talleres</h2>
          <nav className="mt-4 flex flex-col gap-2" aria-label="Talleres">
            {WORKSHOP_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/75 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-sm text-white/65 sm:px-6">
          Enlace Escolar © <CopyrightYear /> - Todos los derechos reservados. Un
          producto de DreamCo SpA.
        </p>
      </div>
    </footer>
  );
}

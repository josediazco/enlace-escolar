import { CheckCircle2 } from "lucide-react";
import { AccreditationMark } from "@/components/accreditation-mark";
import { CountUpStats } from "@/components/count-up-stats";

const CERTIFICATIONS = [
  "Gestión Colaborativa de Conflictos - SUPEREDUC",
  "Ley 21.809 sobre Convivencia, Buen Trato y Bienestar de las Comunidades Educativas - Agencia de Calidad de la Educación",
  "Derechos de la Infancia e Inclusión - UNICEF Agora",
] as const;

const LOGOS = [
  {
    src: "/logos/supereduc.png",
    alt: "Superintendencia de Educación Escolar, Gobierno de Chile",
    width: 500,
    height: 254,
    caption: "Superintendencia de Educación",
  },
  {
    src: "/logos/agencia.png",
    alt: "Agencia de Calidad de la Educación, Gobierno de Chile",
    width: 500,
    height: 254,
    caption: "Agencia de Calidad de la Educación",
  },
  {
    src: "/logos/unicef-agora.png",
    alt: "UNICEF Agora, Your Learning Hub",
    width: 500,
    height: 452,
    caption: "UNICEF Agora - Salvaguardia e Inclusión",
  },
] as const;

export function AboutSection() {
  return (
    <section id="nosotros" className="scroll-mt-24 bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.16em] text-[#1E6F6D] uppercase">
            Trayectoria
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2A44] sm:text-4xl">
            Por qué trabajar con nosotros
          </h2>
        </div>

        <div className="mt-12">
          <CountUpStats />
        </div>

        <div className="mt-16 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#0F2A44]/8 sm:p-10">
          <h3 className="text-2xl font-semibold text-[#0F2A44]">
            Equipo Relator
          </h3>
          <p className="mt-4 max-w-4xl text-[15px] leading-7 text-[#1E293B]/85">
            Nuestros profesionales de{" "}
            <strong className="font-bold">Trabajo Social</strong> se encuentran
            certificados en las siguientes áreas:
          </p>
          <ul className="mt-4 max-w-4xl space-y-3">
            {CERTIFICATIONS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[15px] leading-7 text-[#1E293B]/85"
              >
                <CheckCircle2
                  className="mt-1 h-5 w-5 shrink-0 text-[#1E6F6D]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {LOGOS.map((logo) => (
              <AccreditationMark
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                caption={logo.caption}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { CountUpStats } from "@/components/count-up-stats";

const LOGOS = [
  {
    src: "/logos/supereduc.svg",
    alt: "SUPEREDUC",
  },
  {
    src: "/logos/agencia-calidad.svg",
    alt: "Agencia de Calidad de la Educación",
  },
  {
    src: "/logos/unicef-agora.svg",
    alt: "UNICEF Agora",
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
            <br />
            <br />
            ✅ Gestión Colaborativa de Conflictos - SUPEREDUC
            <br />
            ✅ Ley 21.809 sobre Convivencia, Buen Trato y Bienestar de las
            Comunidades Educativas - Agencia de Calidad de la Educación
            <br />
            ✅ Derechos de la Infancia e Inclusión - UNICEF Agora
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {LOGOS.map((logo) => (
              <div
                key={logo.src}
                className="flex h-24 items-center justify-center rounded-xl bg-[#F8FAFC] px-3 ring-1 ring-[#0F2A44]/6"
              >
                {/* SVG placeholders: replace files in /public/logos with official assets. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={logo.alt}
                  width={280}
                  height={72}
                  className="h-16 w-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

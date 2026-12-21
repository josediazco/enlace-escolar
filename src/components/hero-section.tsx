import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[88vh] items-end overflow-hidden pt-16"
    >
      <Image
        src="/images/hero-taller.jpg"
        alt="Taller socioeducativo en un aula escolar"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F2A44]/92 via-[#0F2A44]/78 to-[#0F2A44]/55" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-20 sm:px-6 lg:py-28">
        <p className="text-xs font-medium tracking-[0.14em] text-[#9ED9D4] uppercase sm:text-sm sm:tracking-[0.18em]">
          Consultora institucional · Santiago
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Talleres Socioeducativos
        </h1>
        <p className="max-w-2xl text-lg text-white/90 sm:text-xl">
          Cumplimiento normativo y mejor convivencia escolar
        </p>
        <div>
          <Link
            href="/#cotizar"
            className="inline-flex h-12 items-center rounded-xl bg-[#1E6F6D] px-6 text-base font-medium text-white shadow-lg shadow-black/20 transition hover:bg-[#185c5a]"
          >
            Generar cotización
          </Link>
        </div>
      </div>
    </section>
  );
}

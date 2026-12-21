"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";

const NAV_ITEMS = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#talleres", label: "Talleres" },
  { href: "/noticias", label: "Noticias" },
  { href: "/#contacto", label: "Contacto" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0F2A44]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/#inicio"
          className="flex items-center gap-2.5 text-white"
          onClick={(event) => {
            setOpen(false);
            if (window.location.pathname !== "/") return;
            const start = document.getElementById("inicio");
            if (!start) return;
            event.preventDefault();
            start.scrollIntoView({ behavior: "smooth", block: "start" });
            if (window.location.hash !== "#inicio") {
              window.history.pushState(null, "", "/#inicio");
            }
          }}
        >
          <BrandMark className="size-9" />
          <span className="text-base font-semibold tracking-tight sm:text-lg">
            Enlace Escolar
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Principal">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/85 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#cotizar"
            className="hidden h-10 items-center rounded-xl bg-[#1E6F6D] px-4 text-sm font-medium text-white transition hover:bg-[#185c5a] sm:inline-flex"
          >
            Generar cotización
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-xl text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">Abrir menú</span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-[#0F2A44] px-4 py-4 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Móvil">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#cotizar"
              className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-[#1E6F6D] px-4 text-sm font-medium text-white"
              onClick={() => setOpen(false)}
            >
              Generar cotización
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

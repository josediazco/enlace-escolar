"use client";

import { useState } from "react";
import { Layers, MapPin } from "lucide-react";
import { CatalogViewTracker } from "@/components/analytics-events";
import { QuoteSection } from "@/components/quote-form";
import { trackQuoteClick } from "@/lib/analytics";
import type { WorkshopCategory } from "@/data/workshops-catalog";
import type { CatalogWorkshop } from "@/lib/workshops";

export function WorkshopCatalog({
  category,
  workshops,
  error,
}: {
  category: WorkshopCategory;
  workshops: CatalogWorkshop[];
  error: boolean;
}) {
  const [preselectedWorkshop, setPreselectedWorkshop] = useState<string>();
  const [preselectNonce, setPreselectNonce] = useState(0);

  function quoteWorkshop(title: string) {
    setPreselectedWorkshop(title);
    setPreselectNonce((current) => current + 1);
    document.getElementById("cotizar")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <>
      <CatalogViewTracker category={category} />
      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight text-[#0F2A44] sm:text-4xl">
            Catálogo de talleres disponibles
          </h2>
          {error ? (
            <p className="mt-8 rounded-2xl bg-white px-5 py-4 text-sm leading-6 text-[#1E293B]/80 ring-1 ring-[#0F2A44]/8">
              No pudimos cargar el catálogo de talleres. Intente nuevamente en
              unos minutos.
            </p>
          ) : workshops.length === 0 ? (
            <p className="mt-8 rounded-2xl bg-white px-5 py-4 text-sm leading-6 text-[#1E293B]/80 ring-1 ring-[#0F2A44]/8">
              No hay talleres activos en esta categoría.
            </p>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {workshops.map((workshop) => (
                <article
                  key={workshop.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <h3 className="text-lg font-bold text-[#0F2A44]">
                      {workshop.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#1E293B]/80">
                      {workshop.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#0F2A44] ring-1 ring-[#0F2A44]/8">
                        <MapPin
                          className="size-3.5 text-[#1E6F6D]"
                          aria-hidden="true"
                        />
                        {workshop.modality}
                      </span>
                      {workshop.methodology ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#0F2A44] ring-1 ring-[#0F2A44]/8">
                          <Layers
                            className="size-3.5 text-[#1E6F6D]"
                            aria-hidden="true"
                          />
                          {workshop.methodology}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      trackQuoteClick("ficha_taller");
                      quoteWorkshop(workshop.title);
                    }}
                    className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-[#1E6F6D] px-4 text-sm font-medium text-white transition hover:bg-[#185c5a]"
                  >
                    Generar cotización
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <QuoteSection
        defaultCategory={category}
        preselectedWorkshop={preselectedWorkshop}
        preselectNonce={preselectNonce}
      />
    </>
  );
}

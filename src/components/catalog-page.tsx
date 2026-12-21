import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkshopCatalog } from "@/components/workshop-catalog";
import type { WorkshopCategory } from "@/data/workshops-catalog";
import { getCatalogWorkshops } from "@/lib/workshops";

export async function CatalogPage({
  category,
  audience,
  lead,
}: {
  category: WorkshopCategory;
  audience: string;
  lead: string;
}) {
  const workshops = await getCatalogWorkshops(category);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#0F2A44] pt-16 text-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="text-sm text-white/70">
              <Link href="/" className="transition hover:text-white">
                Inicio
              </Link>
              <span aria-hidden="true"> / </span>
              <span>Talleres para {audience}</span>
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Talleres para {audience}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
              {lead}
            </p>
          </div>
        </section>
        <WorkshopCatalog
          category={category}
          workshops={workshops ?? []}
          error={workshops === null}
        />
      </main>
      <SiteFooter />
    </>
  );
}

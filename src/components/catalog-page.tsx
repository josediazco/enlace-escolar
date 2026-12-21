import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkshopCatalog } from "@/components/workshop-catalog";
import type { WorkshopCategory } from "@/data/workshops-catalog";
import { absoluteUrl, ORGANIZATION_ID, SITE_NAME } from "@/lib/seo";
import { getCatalogWorkshops } from "@/lib/workshops";

export async function CatalogPage({
  category,
  audience,
  lead,
  path,
}: {
  category: WorkshopCategory;
  audience: string;
  lead: string;
  path: string;
}) {
  const workshops = await getCatalogWorkshops(category);
  const pageUrl = absoluteUrl(path);
  const pageName = `Talleres para ${audience}`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: pageName,
        item: pageUrl,
      },
    ],
  };

  const catalogJsonLd =
    workshops && workshops.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Catálogo de talleres disponibles",
          numberOfItems: workshops.length,
          itemListElement: workshops.map((workshop, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: workshop.title,
              description: workshop.description,
              serviceType: "Taller presencial",
              category,
              provider: {
                "@type": "EducationalOrganization",
                "@id": ORGANIZATION_ID,
                name: SITE_NAME,
              },
              areaServed: {
                "@type": "Country",
                name: "Chile",
              },
              url: pageUrl,
            },
          })),
        }
      : null;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      {catalogJsonLd ? <JsonLd data={catalogJsonLd} /> : null}
      <SiteHeader />
      <main>
        <section className="bg-[#0F2A44] pt-16 text-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="text-sm text-white/70">
              <Link href="/" className="transition hover:text-white">
                Inicio
              </Link>
              <span aria-hidden="true"> / </span>
              <span>{pageName}</span>
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              {pageName}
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

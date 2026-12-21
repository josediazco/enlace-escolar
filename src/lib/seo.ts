import type { Metadata } from "next";

export const SITE_URL = "https://enlaceescolar.cl";
export const SITE_NAME = "Enlace Escolar";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const HOME_TITLE = "Talleres Socioeducativos y Ley 21.809 | Enlace Escolar";
export const HOME_DESCRIPTION =
  "Talleres presenciales para colegios en Chile: cumplimiento normativo, buen trato, mediación y Dossier de Evidencia listo para SUPEREDUC.";

export const OG_IMAGE = {
  url: "/images/hero-taller.jpg",
  width: 2000,
  height: 1245,
  alt: "Taller socioeducativo presencial en un colegio de Chile",
} as const;

export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "es_CL",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

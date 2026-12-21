export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-89QHHY4JCW";

/**
 * No cookie banner is active. Leave this false so GA4 can measure visits.
 * To turn a banner on later:
 * 1. Set CONSENT_BANNER_ENABLED to true. Consent Mode then defaults every
 *    storage flag to denied, so analytics cookies are not set before consent.
 * 2. Render a visible banner that calls updateAnalyticsConsent(true) only
 *    after the visitor explicitly accepts, and updateAnalyticsConsent(false)
 *    if they reject.
 * 3. Keep the consent default script in the root layout ahead of GoogleAnalytics.
 */
export const CONSENT_BANNER_ENABLED = false;

export type QuoteClickOrigin =
  | "hero"
  | "card_docentes"
  | "card_apoderados"
  | "card_estudiantes"
  | "ficha_taller";

export type CatalogViewCategory = "docentes" | "apoderados" | "estudiantes";

export type ConsentValue = "granted" | "denied";

export type ConsentState = {
  analytics_storage: ConsentValue;
  ad_storage: ConsentValue;
  ad_user_data: ConsentValue;
  ad_personalization: ConsentValue;
};

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function getDefaultConsentState(): ConsentState {
  const value: ConsentValue = CONSENT_BANNER_ENABLED ? "denied" : "granted";
  return {
    analytics_storage: value,
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  };
}

export function consentDefaultScript(): string {
  const consent = getDefaultConsentState();
  return `
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('consent', 'default', ${JSON.stringify(consent)});
  `;
}

function getGtag(): Gtag | null {
  if (typeof window === "undefined") return null;
  return typeof window.gtag === "function" ? window.gtag : null;
}

export function updateAnalyticsConsent(granted: boolean): void {
  const gtag = getGtag();
  if (!gtag) return;
  const value: ConsentValue = granted ? "granted" : "denied";
  gtag("consent", "update", {
    analytics_storage: value,
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  });
}

function sendEvent(name: string, params: Record<string, string | number>): void {
  if (typeof window === "undefined") return;

  const attempt = (remaining: number) => {
    const gtag = getGtag();
    if (gtag) {
      gtag("event", name, params);
      return;
    }
    if (remaining <= 0) return;
    window.setTimeout(() => attempt(remaining - 1), 250);
  };

  attempt(12);
}

export function trackQuoteClick(origin: QuoteClickOrigin): void {
  sendEvent("cta_quote_click", { origin });
}

export function trackWorkshopCatalogView(category: CatalogViewCategory): void {
  sendEvent("workshop_catalog_view", { category });
}

export function trackQuoteSubmitSuccess(
  category: string,
  selectedWorkshopCount: number,
): void {
  sendEvent("quote_submit_success", {
    category,
    selected_workshop_count: selectedWorkshopCount,
  });
}

export function catalogViewCategory(
  category: string,
): CatalogViewCategory | null {
  if (category === "Talleres para Docentes") return "docentes";
  if (category === "Talleres para Apoderados") return "apoderados";
  if (category === "Talleres para Estudiantes") return "estudiantes";
  return null;
}

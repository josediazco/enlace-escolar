"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  catalogViewCategory,
  trackQuoteClick,
  trackWorkshopCatalogView,
  type QuoteClickOrigin,
} from "@/lib/analytics";

export function CatalogViewTracker({ category }: { category: string }) {
  useEffect(() => {
    const viewCategory = catalogViewCategory(category);
    if (!viewCategory) return;
    trackWorkshopCatalogView(viewCategory);
  }, [category]);

  return null;
}

export function TrackedQuoteLink({
  href,
  origin,
  className,
  children,
}: {
  href: string;
  origin: QuoteClickOrigin;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => trackQuoteClick(origin)}
    >
      {children}
    </Link>
  );
}

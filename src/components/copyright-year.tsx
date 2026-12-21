"use client";

import { useSyncExternalStore } from "react";
import { currentYearInChile } from "@/lib/chile-time";

function subscribe() {
  return () => {};
}

function getYear() {
  return currentYearInChile();
}

function getServerYear() {
  return null;
}

export function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);
  return <>{year ?? ""}</>;
}

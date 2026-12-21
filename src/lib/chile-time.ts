const CHILE_TZ = "America/Santiago";

export function currentYearInChile(date = new Date()): number {
  const year = new Intl.DateTimeFormat("en-US", {
    timeZone: CHILE_TZ,
    year: "numeric",
  }).format(date);
  return Number(year);
}

export function formatChileDateTime(date = new Date()): string {
  return new Intl.DateTimeFormat("es-CL", {
    timeZone: CHILE_TZ,
    dateStyle: "full",
    timeStyle: "short",
  }).format(date);
}

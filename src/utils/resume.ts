import type { Locale } from "@paraglide/runtime";

export function getResumePdf(locale: Locale): string {
  return locale === "es"
    ? "/documents/CV-Español.pdf"
    : "/documents/CV-English.pdf";
}

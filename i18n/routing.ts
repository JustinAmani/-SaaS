import { defineRouting } from "next-intl/routing";

export const locales = ["fr", "en", "es", "ar", "zh", "pt", "ru", "de", "ja", "hi"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "fr",
  localeDetection: true,
});

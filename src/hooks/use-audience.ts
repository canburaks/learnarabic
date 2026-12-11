import { useRouter } from "next/router";
import { asLocale, type Locale } from "@/config/i18n";

/** The learner audience = the active locale (tr → Turkish speakers, en → English speakers). */
export function useAudience(): Locale {
  return asLocale(useRouter().locale);
}

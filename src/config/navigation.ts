import { Routes } from "@/config/routes";

/** Primary navigation. Labels are i18n keys in `common:nav.*`. */
export const MAIN_NAV = [
  { key: "today", href: Routes.today() },
  { key: "learn", href: Routes.learn() },
  { key: "alphabet", href: Routes.alphabet() },
  { key: "practice", href: Routes.practice() },
  { key: "progress", href: Routes.progress() },
] as const;
export type MainNavKey = (typeof MAIN_NAV)[number]["key"];

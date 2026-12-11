import {
  BookOpenIcon,
  CalendarCheckIcon,
  ChartLineIcon,
  DumbbellIcon,
  type LucideIcon,
  ShapesIcon,
} from "lucide-react";
import { Routes } from "@/config/routes";

/** Primary navigation. Labels are i18n keys in `common:nav.*`; icons show in the mobile menu. */
export const MAIN_NAV: ReadonlyArray<{ key: string; href: string; icon: LucideIcon }> = [
  { key: "today", href: Routes.today(), icon: CalendarCheckIcon },
  { key: "learn", href: Routes.learn(), icon: BookOpenIcon },
  { key: "alphabet", href: Routes.alphabet(), icon: ShapesIcon },
  { key: "practice", href: Routes.practice(), icon: DumbbellIcon },
  { key: "progress", href: Routes.progress(), icon: ChartLineIcon },
];

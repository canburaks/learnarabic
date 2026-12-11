import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import { cn } from "@/lib/utils";
import { Namespace } from "@/config/i18n";
import { MAIN_NAV } from "@/config/navigation";
import { Spring } from "@/config/motion";

const isActivePath = (current: string, href: string) => current === href || current.startsWith(`${href}/`);

export function MainNav({
  orientation = "horizontal",
  onNavigate,
}: {
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
}) {
  const { t } = useTranslation(Namespace.Common);
  const { pathname } = useRouter();
  return (
    <nav aria-label={t("nav.label")} className={cn("flex gap-1", orientation === "vertical" && "flex-col")}>
      {MAIN_NAV.map(({ key, href, icon: Icon }) => {
        const isActive = isActivePath(pathname, href);
        const isVertical = orientation === "vertical";
        return (
          <Link
            key={key}
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative rounded-lg font-medium transition-colors",
              isVertical ? "flex items-center gap-3 px-3 py-3 text-base" : "px-3 py-2 text-sm",
              isActive
                ? cn("text-accent-foreground", isVertical && "bg-accent")
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {/* One shared pill travels to the active item between pages (the header stays mounted). */}
            {isActive && !isVertical && (
              <motion.span
                layoutId="main-nav-active"
                transition={Spring.snappy}
                className="absolute inset-0 rounded-lg bg-accent"
                aria-hidden="true"
              />
            )}
            {isVertical && <Icon className={cn("size-5", isActive ? "text-primary" : "text-muted-foreground")} />}
            <span className="relative">{t(`nav.${key}`)}</span>
          </Link>
        );
      })}
    </nav>
  );
}

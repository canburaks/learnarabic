import { FlagIcon, RouteIcon, SparklesIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import type { Section } from "@/types/content";
import { cn } from "@/lib/utils";

/**
 * Soft ordering hint for a section (docs/CURRICULUM.md §2.8): "start here", "best after X"
 * or "start any time". Never locks anything.
 */
export function SectionPathHint({
  section,
  isFirst,
  className,
}: {
  section: Section;
  isFirst: boolean;
  className?: string;
}) {
  const { t } = useTranslation(Namespace.Curriculum);
  const after = section.recommendedAfter ?? [];
  const Icon = isFirst ? FlagIcon : after.length > 0 ? RouteIcon : SparklesIcon;
  const text = isFirst
    ? t("path.start")
    : after.length > 0
      ? t("path.after", { sections: after.map((id) => t(`sections.${id}.title`)).join(", ") })
      : t("path.anyTime");
  return (
    <p className={cn("flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground", className)}>
      <Icon className="mt-0.5 size-3.5 shrink-0" />
      <span>{text}</span>
    </p>
  );
}

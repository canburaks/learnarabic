import { InfoIcon, CompassIcon, LanguagesIcon, TriangleAlertIcon, type LucideIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { cn } from "@/lib/utils";
import { Namespace } from "@/config/i18n";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { RichParagraphs } from "@/features/lesson-blocks/block-frame";

type TipVariant = NonNullable<BlockComponentProps<"tip">["block"]["params"]["variant"]>;

const VARIANTS: Record<TipVariant, { icon: LucideIcon; className: string }> = {
  info: { icon: InfoIcon, className: "border-primary/30 bg-primary/5" },
  bridge: { icon: LanguagesIcon, className: "border-accent-coral/35 bg-accent-coral/8" },
  everyday: { icon: CompassIcon, className: "border-accent-gold/40 bg-accent-gold/10" },
  warning: { icon: TriangleAlertIcon, className: "border-warning/50 bg-warning/10" },
};

export function TipBlock({ block, context }: BlockComponentProps<"tip">) {
  const { t } = useTranslation(Namespace.Lesson);
  const { title, body } = useBlockText(context, block.id);
  const variant = block.params.variant ?? "info";
  const { icon: Icon, className } = VARIANTS[variant];
  return (
    <aside className={cn("flex gap-4 rounded-2xl border p-5", className)}>
      <Icon className="mt-1 size-5 shrink-0 text-foreground/70" />
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold">{title ?? t(`tip.${variant}`)}</span>
        {body && <RichParagraphs text={body} className="text-base text-foreground/80 sm:text-base" />}
      </div>
    </aside>
  );
}

import { useTranslation } from "next-i18next/pages";
import { HandIcon } from "lucide-react";
import { Namespace } from "@/config/i18n";
import { cn } from "@/lib/utils";
import { Handedness, useSettingsStore } from "@/stores/settings-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { JoiningType } from "@/types/content";
import { getAllLetters } from "@/lib/content/letters";
import { ArabicText } from "@/components/arabic/arabic-text";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

/** Core letters that never join forwards: the pen always lifts after them. */
const NON_JOINERS = getAllLetters().filter((l) => l.isCore && l.joining === JoiningType.Right);

/** Accordion item id. */
const PEN_HOLD_ITEM = "pen-hold";

/** Tip keys under alphabet:penHold.tips (shown for both hands). */
const TIPS = ["grip", "height", "pressure", "lift", "dots"] as const;

/** Side view: pen leaning back on the paper, fingers 2–3 cm above the tip. Mirrored for left hands. */
function SideView({ isLeft }: { isLeft: boolean }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const flip = (x: number) => (isLeft ? 220 - x : x);
  return (
    <svg viewBox="0 0 220 150" role="img" aria-label={t("penHold.sideLabel")} className="w-full overflow-visible">
      <g transform={isLeft ? "translate(220 0) scale(-1 1)" : undefined}>
        <line x1="10" y1="128" x2="210" y2="128" className="stroke-muted-foreground/60" strokeWidth="2" />
        <g transform="rotate(-52 50 128)">
          <rect
            x="50"
            y="122"
            width="160"
            height="12"
            rx="5"
            className="fill-card stroke-muted-foreground"
            strokeWidth="1.5"
          />
          <rect x="74" y="121" width="44" height="14" rx="5" className="fill-primary/80" />
          <path d="M50 122 L38 128 L50 134 Z" className="fill-foreground" />
        </g>
        {/* tip-to-fingers bracket */}
        <path d="M30 134 L58 98" className="stroke-primary" strokeWidth="1.5" strokeDasharray="3 3" />
        {/* light pressure arrow */}
        <path
          d="M118 30 L104 48"
          className="stroke-muted-foreground"
          strokeWidth="1.5"
          markerEnd="url(#pen-hold-arrow)"
        />
      </g>
      <defs>
        <marker
          id="pen-hold-arrow"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 z" className="fill-muted-foreground" />
        </marker>
      </defs>
      <g className="fill-foreground text-[14px]">
        <text x={flip(24)} y="146" textAnchor="middle" className="fill-primary font-semibold">
          {t("penHold.distance")}
        </text>
        <text x={flip(118)} y="98" textAnchor={isLeft ? "end" : "start"}>
          {t("penHold.fingersHere")}
        </text>
        <text x={flip(124)} y="26" textAnchor={isLeft ? "end" : "start"} className="fill-muted-foreground">
          {t("penHold.light")}
        </text>
      </g>
    </svg>
  );
}

/** End-on view: the pen held at three points (tripod). */
function TripodView({ isLeft }: { isLeft: boolean }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const flip = (x: number) => (isLeft ? 180 - x : x);
  const pads = [
    { key: "index", cx: 90, cy: 44, label: { x: 90, y: 12, anchor: "middle" } },
    { key: "thumb", cx: flip(50), cy: 100, label: { x: flip(4), y: 150, anchor: isLeft ? "end" : "start" } },
    { key: "middle", cx: flip(130), cy: 100, label: { x: flip(176), y: 150, anchor: isLeft ? "start" : "end" } },
  ] as const;
  return (
    <svg viewBox="0 0 180 156" role="img" aria-label={t("penHold.tripodLabel")} className="w-full overflow-visible">
      {pads.map((p) => (
        <circle
          key={p.key}
          cx={p.cx}
          cy={p.cy}
          r="26"
          className="fill-accent-sand/70 stroke-muted-foreground/70"
          strokeWidth="1.5"
        />
      ))}
      <circle cx="90" cy="84" r="16" className="fill-card stroke-foreground" strokeWidth="2" />
      <circle cx="90" cy="84" r="4" className="fill-primary" />
      <g className="fill-foreground text-[14px]">
        {pads.map((p) => (
          <text key={p.key} x={p.label.x} y={p.label.y} textAnchor={p.label.anchor}>
            {t(`penHold.finger.${p.key}`)}
          </text>
        ))}
      </g>
    </svg>
  );
}

/**
 * How to hold and move the pen (ballpoint/pencil), with hand-specific advice.
 * The text is the same for every letter, so it stays in an accordion that starts closed.
 */
export function PenHoldGuide({ className }: { className?: string }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const isHydrated = useHydrated();
  const handedness = useSettingsStore((s) => s.handedness);
  const isLeft = isHydrated && handedness === Handedness.Left;
  return (
    <Accordion type="single" collapsible className={cn("rounded-2xl border bg-card px-5", className)}>
      <AccordionItem value={PEN_HOLD_ITEM}>
        <AccordionTrigger className="items-center gap-3 py-4 text-base">
          <span className="flex items-center gap-2">
            <HandIcon className="size-5 shrink-0 text-primary" aria-hidden />
            {t("penHold.title")}
          </span>
        </AccordionTrigger>
        <AccordionContent className="flex h-auto flex-col gap-4 pb-5">
          <div className="grid max-w-md grid-cols-2 items-end gap-3">
            <figure className="flex flex-col gap-1">
              <SideView isLeft={isLeft} />
              <figcaption className="text-center text-xs text-muted-foreground">{t("penHold.sideCaption")}</figcaption>
            </figure>
            <figure className="flex flex-col gap-1">
              <TripodView isLeft={isLeft} />
              <figcaption className="text-center text-xs text-muted-foreground">
                {t("penHold.tripodCaption")}
              </figcaption>
            </figure>
          </div>
          <ul className="flex max-w-prose flex-col gap-2 text-sm leading-relaxed">
            {TIPS.map((tip) => (
              <li key={tip} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>
                  {t(`penHold.tips.${tip}`)}
                  {tip === "lift" && (
                    <span className="ms-1 inline-flex flex-wrap gap-1.5 align-middle" dir="rtl">
                      {NON_JOINERS.map((l) => (
                        <ArabicText key={l.id} text={l.char} size="sm" className="leading-none" />
                      ))}
                    </span>
                  )}
                </span>
              </li>
            ))}
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
              <span>{t(isLeft ? "penHold.hand.left" : "penHold.hand.right")}</span>
            </li>
          </ul>
          <p className="text-xs text-balance text-muted-foreground">{t("penHold.evidence")}</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

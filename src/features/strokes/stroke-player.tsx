import { useId, useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import { PauseIcon, PlayIcon, RotateCcwIcon, SkipBackIcon, SkipForwardIcon } from "lucide-react";
import { type Letter, type LetterPosition, StrokeKind } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { cn } from "@/lib/utils";
import { getLetterStrokes } from "@/lib/content/strokes";
import { parseViewBox } from "@/lib/glyph/outline-geometry";
import { polylinePath } from "@/lib/glyph/stroke-path";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { FORM_TEXT_CLASS } from "@/components/arabic/form-color";
import { Handedness, useSettingsStore } from "@/stores/settings-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { useGlyphOutline } from "@/features/glyph/use-glyph-outline";
import { DrawingConfig, PlaybackConfig } from "@/features/strokes/stroke-config";
import {
  buildTimeline,
  PenPhase,
  penStateAt,
  prepareStrokes,
  strokeAt,
  strokeStartTime,
} from "@/features/strokes/stroke-timeline";
import { useStrokePlayback } from "@/features/strokes/use-stroke-playback";
import { useStrokeText } from "@/features/strokes/use-stroke-text";
import { StrokePen } from "@/features/strokes/stroke-pen";
import { StrokeSteps } from "@/features/strokes/stroke-steps";

export const StrokePlayerVariant = {
  /** Drawing + play button (letter panels, demos). */
  Compact: "compact",
  /** Drawing, full controls and the step-by-step narration. */
  Full: "full",
} as const;
export type StrokePlayerVariant = (typeof StrokePlayerVariant)[keyof typeof StrokePlayerVariant];

export interface StrokePlayerProps {
  letter: Letter;
  position: LetterPosition;
  variant?: StrokePlayerVariant;
  /** CSS width of the drawing (height follows the frame). */
  size?: string;
  className?: string;
}

/** Makes the chosen option of a toggle group clearly visible in both themes. */
const SELECTED_CLASS = "data-[state=on]:border-primary data-[state=on]:bg-primary/15 data-[state=on]:text-foreground";

/** Whether a letter form has authored stroke data. */
export const hasStrokes = (letter: Letter, position: LetterPosition): boolean =>
  Boolean(getLetterStrokes(letter.id, position));

/**
 * Animated handwriting: a pen draws each stroke of the letter in its typical
 * order, lifts between strokes (rises, shadow separates, travels without ink)
 * and lands on the next numbered start point.
 */
export function StrokePlayer({
  letter,
  position,
  variant = StrokePlayerVariant.Compact,
  size = "16rem",
  className,
}: StrokePlayerProps) {
  const { t } = useTranslation([Namespace.Alphabet, Namespace.Common]);
  const markerId = useId();
  const isHydrated = useHydrated();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const shouldColorForms = useSettingsStore((s) => s.shouldColorForms);
  const handedness = useSettingsStore((s) => s.handedness);
  const setSetting = useSettingsStore((s) => s.setSetting);
  const { outline } = useGlyphOutline(letter, position);
  const [speed, setSpeed] = useState<number>(PlaybackConfig.speeds[PlaybackConfig.speeds.length - 1]);
  const [isGuideShown, setIsGuideShown] = useState(true);

  const data = getLetterStrokes(letter.id, position);
  const strokes = useMemo(() => prepareStrokes(data?.strokes ?? []), [data]);
  const timeline = useMemo(() => buildTimeline(strokes), [strokes]);
  const texts = useStrokeText(strokes);
  const isFull = variant === StrokePlayerVariant.Full;
  const isStatic = shouldReduceMotion;
  // Only the compact player autoplays; the full player waits for the learner (it may be off-screen).
  const playback = useStrokePlayback(timeline.total, speed, isHydrated && !isStatic && !isFull);
  const { time, isPlaying } = playback;

  // Reduced motion: show the finished letter, step through strokes by hand.
  const [staticStep, setStaticStep] = useState<number | null>(null);

  if (!data || strokes.length === 0) return null;

  const pen = penStateAt(timeline, isStatic ? timeline.total : time);
  const current = isStatic ? (staticStep ?? strokes.length - 1) : strokeAt(timeline, time);
  const isDone = !isPlaying && time >= timeline.total - 1e-3;
  const progressOf = (i: number) => (isStatic ? (staticStep === null || i <= staticStep ? 1 : 0) : pen.progress[i]);
  const isOverview = isStatic || isDone || (!isPlaying && time === 0);

  // Frame: glyph box padded, with a minimum size so the pen keeps a constant scale.
  const vb = outline ? parseViewBox(outline.viewBox) : { x: 0, y: 500, width: 800, height: 700 };
  const { padding, minWidth, minHeight, baseline } = DrawingConfig;
  const width = Math.max(vb.width + padding, minWidth);
  const top = Math.min(vb.y - padding / 2, baseline - minHeight * 0.62);
  const bottom = Math.max(vb.y + vb.height + padding / 2, top + minHeight);
  const frame = { x: vb.x + vb.width / 2 - width / 2, y: top, width, height: bottom - top };
  const colorClass = shouldColorForms ? FORM_TEXT_CLASS[position] : "text-foreground";
  const angle = handedness === Handedness.Left ? DrawingConfig.penAngleLeft : DrawingConfig.penAngleRight;
  const lifts = strokes.length - 1;
  const label = t("alphabet:strokes.label", { letter: letter.char, position: t(`common:positions.${position}`) });

  const seekStroke = (i: number) => {
    const clamped = Math.min(Math.max(i, 0), strokes.length - 1);
    if (isStatic) return setStaticStep(clamped);
    playback.seek(strokeStartTime(timeline, clamped));
    playback.play(timeline.drawWindows[clamped][1]);
  };
  const togglePlay = () => {
    if (isStatic) return setStaticStep(null);
    if (isPlaying) playback.pause();
    else playback.play();
  };
  const restart = () => {
    if (isStatic) return setStaticStep(0);
    playback.seek(0);
    playback.play();
  };

  const phaseText =
    isStatic || (!isPlaying && time === 0) ? null : t(`alphabet:strokes.phase.${isDone ? PenPhase.Leave : pen.phase}`);

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="relative" style={{ width: size, maxWidth: "100%" }}>
        <svg
          viewBox={`${frame.x} ${frame.y} ${frame.width} ${frame.height}`}
          role="img"
          aria-label={label}
          className={cn("w-full overflow-visible", colorClass)}
        >
          <defs>
            <marker
              id={markerId}
              viewBox="0 0 10 10"
              refX="6"
              refY="5"
              markerWidth="3.2"
              markerHeight="3.2"
              orient="auto"
            >
              <path d="M0,0 L10,5 L0,10 z" className="fill-foreground/70" />
            </marker>
          </defs>
          {/* writing line */}
          <line
            x1={frame.x}
            x2={frame.x + frame.width}
            y1={baseline}
            y2={baseline}
            className="stroke-muted-foreground/40"
            strokeWidth={4}
            strokeDasharray="18 14"
          />
          {/* model letter */}
          {outline && isGuideShown && <path d={outline.d} className="fill-muted-foreground/15" />}
          {/* the path still to come */}
          {strokes.map((s, i) =>
            progressOf(i) < 1 ? (
              <path
                key={`ghost-${i}`}
                d={polylinePath(s.line.points)}
                fill="none"
                className="stroke-muted-foreground/35"
                strokeWidth={s.stroke.kind === StrokeKind.Dot ? DrawingConfig.dotWidth * 0.6 : 6}
                strokeDasharray={s.stroke.kind === StrokeKind.Dot ? undefined : "4 16"}
                strokeLinecap="round"
              />
            ) : null,
          )}
          {/* ink */}
          {strokes.map((s, i) => {
            const p = progressOf(i);
            if (p <= 0) return null;
            const isDot = s.stroke.kind === StrokeKind.Dot;
            return (
              <path
                key={`ink-${i}`}
                d={polylinePath(s.line.points)}
                fill="none"
                stroke="currentColor"
                strokeWidth={isDot ? DrawingConfig.dotWidth : DrawingConfig.inkWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1 - p}
                opacity={isStatic && staticStep !== null && i !== staticStep ? 0.45 : 1}
              />
            );
          })}
          {/* direction arrows in the overview */}
          {isOverview &&
            strokes.map((s, i) =>
              s.stroke.kind === StrokeKind.Dot ? null : (
                <path
                  key={`arrow-${i}`}
                  d={polylinePath(s.line.points)}
                  fill="none"
                  className="stroke-foreground/55"
                  strokeWidth={5}
                  markerEnd={`url(#${markerId})`}
                />
              ),
            )}
          {/* numbered start points */}
          {strokes.map((s, i) => {
            const isShown = isOverview || progressOf(i) === 0 || i === current;
            if (!isShown) return null;
            const [x, y] = s.line.points[0];
            const r = DrawingConfig.markerRadius;
            const isActive = i === current && !isOverview;
            return (
              <g key={`start-${i}`} aria-hidden>
                <circle cx={x} cy={y} r={r} className={isActive ? "fill-primary" : "fill-foreground/75"} />
                <text
                  x={x}
                  y={y}
                  dy="0.35em"
                  textAnchor="middle"
                  fontSize={r * 1.25}
                  fontWeight={700}
                  className="fill-background"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
          {!isStatic && isHydrated && (
            <StrokePen
              x={pen.x}
              y={pen.y}
              height={pen.height}
              angle={angle}
              opacity={isDone ? 0 : pen.phase === PenPhase.Leave ? 1 - pen.height : 1}
            />
          )}
        </svg>
        {!isFull && (
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            className="absolute end-0 top-0"
            aria-label={isPlaying ? t("alphabet:strokes.pause") : t("common:actions.replay")}
            onClick={isPlaying ? playback.pause : restart}
          >
            {isPlaying ? <PauseIcon /> : <RotateCcwIcon />}
          </Button>
        )}
      </div>

      {isFull && (
        <>
          {/* Touch screens: every player control at least 40px. */}
          <div className="flex flex-wrap items-center gap-2 max-sm:[&_button]:min-h-10 max-sm:[&_button]:min-w-10">
            <Button
              type="button"
              size="sm"
              onClick={togglePlay}
              aria-label={isPlaying ? t("alphabet:strokes.pause") : t("alphabet:strokes.play")}
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
              {isPlaying ? t("alphabet:strokes.pause") : t("alphabet:strokes.play")}
            </Button>
            <Button
              type="button"
              size="icon-sm"
              variant="outline"
              onClick={restart}
              aria-label={t("alphabet:strokes.restart")}
            >
              <RotateCcwIcon />
            </Button>
            <Button
              type="button"
              size="icon-sm"
              variant="outline"
              onClick={() => seekStroke(current - 1)}
              disabled={current <= 0}
              aria-label={t("alphabet:strokes.prevStroke")}
            >
              <SkipBackIcon />
            </Button>
            <Button
              type="button"
              size="icon-sm"
              variant="outline"
              onClick={() => seekStroke(isOverview && (!isStatic || staticStep === null) ? 0 : current + 1)}
              disabled={
                isStatic
                  ? staticStep !== null && staticStep >= strokes.length - 1
                  : !isOverview && current >= strokes.length - 1
              }
              aria-label={t("alphabet:strokes.nextStroke")}
            >
              <SkipForwardIcon />
            </Button>
            {!isStatic && (
              <ToggleGroup
                type="single"
                variant="outline"
                size="sm"
                value={String(speed)}
                onValueChange={(v) => v && setSpeed(Number(v))}
                aria-label={t("alphabet:strokes.speed")}
              >
                {PlaybackConfig.speeds.map((s) => (
                  <ToggleGroupItem key={s} value={String(s)} className={cn("px-2.5 tabular-nums", SELECTED_CLASS)}>
                    {t("alphabet:strokes.speedValue", { value: s })}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            )}
          </div>
          {!isStatic && (
            <Slider
              value={[time]}
              min={0}
              max={timeline.total}
              step={0.01}
              onValueChange={([v]) => {
                playback.pause();
                playback.seek(v);
              }}
              aria-label={t("alphabet:strokes.scrub")}
            />
          )}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground max-sm:[&_[data-slot=toggle-group-item]]:min-h-10">
            <ToggleGroup
              type="single"
              variant="outline"
              size="sm"
              value={handedness}
              onValueChange={(v) => v && setSetting("handedness", v as Handedness)}
              aria-label={t("alphabet:strokes.hand")}
            >
              <ToggleGroupItem value={Handedness.Right} className={cn("px-2.5", SELECTED_CLASS)}>
                {t("alphabet:strokes.handRight")}
              </ToggleGroupItem>
              <ToggleGroupItem value={Handedness.Left} className={cn("px-2.5", SELECTED_CLASS)}>
                {t("alphabet:strokes.handLeft")}
              </ToggleGroupItem>
            </ToggleGroup>
            <label className="flex items-center gap-2 max-sm:min-h-10">
              <Switch checked={isGuideShown} onCheckedChange={setIsGuideShown} />
              {t("alphabet:strokes.guide")}
            </label>
            <span className="tabular-nums">{t("alphabet:strokes.summary", { count: strokes.length, lifts })}</span>
          </div>
          <p className="text-sm font-medium">{isStatic ? t("alphabet:strokes.reducedMotion") : phaseText}</p>
          {/* Screen readers hear each stroke once, not every pen phase. */}
          <p className="sr-only" aria-live="polite">
            {(isStatic ? staticStep === null : isOverview)
              ? ""
              : t("alphabet:strokes.stepAnnounce", { n: current + 1, total: strokes.length, text: texts[current] })}
          </p>
          <StrokeSteps
            texts={texts}
            kinds={strokes.map((s) => s.stroke.kind)}
            current={(isStatic ? staticStep === null : isOverview) ? -1 : current}
            onSelect={seekStroke}
          />
          <p className="text-xs text-balance text-muted-foreground">
            {t("alphabet:strokes.honesty")} {t(`alphabet:strokes.source.${data.source}`)}
          </p>
        </>
      )}
    </div>
  );
}

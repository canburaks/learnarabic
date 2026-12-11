import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckIcon, EraserIcon, EyeIcon, EyeOffIcon, Undo2Icon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { useTheme } from "next-themes";
import type { Letter, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { LearningConfig } from "@/config/learning";
import { Duration, Spring } from "@/config/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { LetterForm } from "@/components/arabic/letter-form";
import { FORM_TEXT_CLASS } from "@/components/arabic/form-color";
import { useSettingsStore } from "@/stores/settings-store";
import { parseViewBox } from "@/lib/glyph/outline-geometry";
import { TraceConfig } from "@/features/glyph/glyph-config";
import { type InkStroke, type TraceScore, scoreTrace } from "@/features/glyph/trace-score";
import { useGlyphOutline } from "@/features/glyph/use-glyph-outline";

export interface TracePadProps {
  letter: Letter;
  position: LetterPosition;
  /** Called when the learner submits a trace; coverage is 0..1 (overshoot-penalised). */
  onScored?: (coverage: number) => void;
  /** Recall mode: the guide stays hidden (and cannot be toggled) until the learner presses check. */
  isGuideHiddenUntilChecked?: boolean;
  /** Replaces the default "trace over the guide" hint under the pad. */
  hint?: string;
  className?: string;
}

interface Surface {
  width: number;
  height: number;
}

const toPercent = (value: number) => Math.round(value * 100);

/** Drawing surface over a faint guide glyph; scores how well the learner covered it. */
export function TracePad({ letter, position, ...rest }: TracePadProps) {
  return <TracePadSurface key={`${letter.id}-${position}`} letter={letter} position={position} {...rest} />;
}

function TracePadSurface({
  letter,
  position,
  onScored,
  isGuideHiddenUntilChecked = false,
  hint,
  className,
}: TracePadProps) {
  const { t } = useTranslation(Namespace.Alphabet);
  const { outline, isLoading } = useGlyphOutline(letter, position);
  const shouldColorForms = useSettingsStore((s) => s.shouldColorForms);
  const { resolvedTheme } = useTheme();

  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<InkStroke[]>([]);
  const isDrawingRef = useRef(false);

  const [surface, setSurface] = useState<Surface | null>(null);
  const [inkCount, setInkCount] = useState(0);
  const [isGuideShown, setIsGuideShown] = useState(true);
  const [result, setResult] = useState<TraceScore | null>(null);

  /** Maps font units → surface pixels (glyph centred with padding). */
  const view = useMemo(() => {
    if (!outline || !surface) return null;
    const box = parseViewBox(outline.viewBox);
    const pad = 1 - TraceConfig.surfacePadding * 2;
    const fit = Math.min((surface.width * pad) / box.width, (surface.height * pad) / box.height);
    const width = surface.width / fit;
    const height = surface.height / fit;
    const x = box.x - (width - box.width) / 2;
    const y = box.y - (height - box.height) / 2;
    const brush = TraceConfig.brushRatio * Math.max(box.width, box.height);
    return { box, fit, x, y, width, height, brush };
  }, [outline, surface]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSurface({ width, height });
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, [outline]);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !view || !surface) return;
    const dpr = window.devicePixelRatio || 1;
    const pixelWidth = Math.round(surface.width * dpr);
    const pixelHeight = Math.round(surface.height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scale = view.fit * dpr;
    ctx.setTransform(scale, 0, 0, scale, -view.x * scale, -view.y * scale);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const color = getComputedStyle(canvas).color;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    for (const stroke of strokesRef.current) {
      if (stroke.length === 1) {
        ctx.beginPath();
        ctx.arc(stroke[0].x, stroke[0].y, (view.brush * stroke[0].w) / 2, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      for (let i = 1; i < stroke.length; i += 1) {
        ctx.beginPath();
        ctx.lineWidth = view.brush * ((stroke[i - 1].w + stroke[i].w) / 2);
        ctx.moveTo(stroke[i - 1].x, stroke[i - 1].y);
        ctx.lineTo(stroke[i].x, stroke[i].y);
        ctx.stroke();
      }
    }
  }, [view, surface]);

  useEffect(() => {
    redraw();
  }, [redraw, resolvedTheme]);

  const pointFrom = (event: PointerEvent | ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !view) return null;
    const rect = canvas.getBoundingClientRect();
    const isPen = event.pointerType === "pen" && event.pressure > 0;
    const w = isPen
      ? TraceConfig.pressureMin + (TraceConfig.pressureMax - TraceConfig.pressureMin) * event.pressure
      : 1;
    return {
      x: view.x + (event.clientX - rect.left) / view.fit,
      y: view.y + (event.clientY - rect.top) / view.fit,
      w,
    };
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    const point = pointFrom(event);
    if (!point) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    isDrawingRef.current = true;
    strokesRef.current.push([point]);
    setResult(null);
    redraw();
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const stroke = strokesRef.current[strokesRef.current.length - 1];
    const samples = event.nativeEvent.getCoalescedEvents?.() ?? [];
    const events = samples.length > 0 ? samples : [event.nativeEvent];
    for (const sample of events) {
      const point = pointFrom(sample);
      if (point) stroke.push(point);
    }
    redraw();
  };

  const endStroke = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    setInkCount(strokesRef.current.length);
  };

  const undo = () => {
    strokesRef.current.pop();
    setInkCount(strokesRef.current.length);
    setResult(null);
    redraw();
  };

  const clear = () => {
    strokesRef.current = [];
    setInkCount(0);
    setResult(null);
    redraw();
  };

  const check = () => {
    if (!outline || !view) return;
    const scored = scoreTrace(outline.d, view.box, strokesRef.current, view.brush / 2);
    setResult(scored);
    onScored?.(scored.score);
  };

  if (!outline) {
    return isLoading ? (
      <Skeleton className={cn("aspect-4/3 w-full rounded-3xl", className)} />
    ) : (
      <div className={cn("flex aspect-4/3 w-full items-center justify-center rounded-3xl border", className)}>
        <LetterForm letter={letter} position={position} size="display" />
      </div>
    );
  }

  const guideClass = shouldColorForms ? FORM_TEXT_CLASS[position] : "text-foreground";
  const tier = result
    ? result.score >= TraceConfig.greatScore
      ? "great"
      : result.score >= LearningConfig.traceCoverageGoal
        ? "good"
        : "retry"
    : null;

  return (
    <div className={cn("flex w-full flex-col gap-3", className)}>
      <div
        ref={frameRef}
        className="relative w-full touch-none overflow-hidden rounded-3xl border bg-card select-none"
        style={{ aspectRatio: TraceConfig.surfaceAspect }}
      >
        {view && (
          <svg
            viewBox={`${view.x} ${view.y} ${view.width} ${view.height}`}
            className={cn("pointer-events-none absolute inset-0 size-full", guideClass)}
            aria-hidden
          >
            <path
              d={outline.d}
              fill="currentColor"
              className="transition-opacity"
              style={{
                opacity: result
                  ? TraceConfig.guideRevealedOpacity
                  : !isGuideShown || isGuideHiddenUntilChecked
                    ? 0
                    : TraceConfig.guideOpacity,
              }}
            />
            {result?.missed.map((p) => (
              <rect
                key={`${p.x}-${p.y}`}
                x={p.x - result.cell}
                y={p.y - result.cell}
                width={result.cell * 2}
                height={result.cell * 2}
                className="fill-destructive/45"
              />
            ))}
          </svg>
        )}
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={t("trace.canvasLabel", { letter: letter.char })}
          className="absolute inset-0 size-full cursor-crosshair text-primary"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" onClick={check} disabled={inkCount === 0}>
          <CheckIcon />
          {t("trace.check")}
        </Button>
        <Button type="button" variant="outline" onClick={undo} disabled={inkCount === 0}>
          <Undo2Icon />
          {t("trace.undo")}
        </Button>
        <Button type="button" variant="outline" onClick={clear} disabled={inkCount === 0}>
          <EraserIcon />
          {t("trace.clear")}
        </Button>
        {!isGuideHiddenUntilChecked && (
          <Button type="button" variant="ghost" onClick={() => setIsGuideShown((v) => !v)} aria-pressed={isGuideShown}>
            {isGuideShown ? <EyeOffIcon /> : <EyeIcon />}
            {isGuideShown ? t("trace.hideGuide") : t("trace.showGuide")}
          </Button>
        )}
      </div>

      <div aria-live="polite" className="min-h-14">
        <AnimatePresence mode="wait">
          {result && tier ? (
            <motion.div
              key={`${result.score}-${inkCount}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ ...Spring.gentle, duration: Duration.base }}
              className={cn(
                "flex flex-col gap-2 rounded-2xl border p-3",
                tier === "retry" ? "border-warning/50 bg-warning/10" : "border-success/40 bg-success/10",
              )}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-semibold">{t(`trace.result.${tier}`)}</span>
                <span className="text-lg font-bold tabular-nums">{toPercent(result.score)}%</span>
              </div>
              <Progress value={toPercent(result.score)} />
              <p className="text-xs text-muted-foreground">
                {t("trace.details", { coverage: toPercent(result.coverage), overshoot: toPercent(result.overshoot) })}
              </p>
            </motion.div>
          ) : (
            <motion.p key="prompt" exit={{ opacity: 0 }} className="text-sm text-muted-foreground">
              {hint ?? t("trace.prompt")}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

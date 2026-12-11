import { useMemo } from "react";
import { useTranslation } from "next-i18next/pages";
import { StrokeKind } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { boundsOf } from "@/lib/glyph/stroke-path";
import {
  describeStroke,
  isBelowLine,
  type MoveDirection,
  type StrokeDescription,
} from "@/features/strokes/stroke-narration";
import type { PreparedStroke } from "@/features/strokes/stroke-timeline";

type Translate = (key: string, options?: Record<string, unknown>) => string;

/** Text per stroke, generated from geometry. `t` resolves keys under the alphabet namespace. */
export const narrateStrokes = (strokes: PreparedStroke[], t: Translate): string[] => {
  const bodyLines = strokes.filter((s) => s.stroke.kind === StrokeKind.Body).map((s) => s.line.points);
  const box = boundsOf(bodyLines.length ? bodyLines : strokes.map((s) => s.line.points));
  const dotTotal = strokes.filter((s) => s.stroke.kind === StrokeKind.Dot).length;
  const dotIndex = (i: number) => strokes.slice(0, i + 1).filter((s) => s.stroke.kind === StrokeKind.Dot).length;
  const list = (moves: MoveDirection[]) => moves.map((m) => t(`strokes.move.${m}`)).join(t("strokes.movesJoin"));
  const describe = (d: StrokeDescription) => {
    const parts = [
      t("strokes.start", {
        vertical: t(`strokes.vertical.${d.start.vertical}`),
        horizontal: t(`strokes.horizontal.${d.start.horizontal}`),
      }),
    ];
    if (d.before.length) parts.push(t("strokes.moves", { list: list(d.before) }));
    if (d.loop) parts.push(t("strokes.loop", { turn: t(`strokes.turn.${d.loop}`) }));
    if (d.after.length) parts.push(t("strokes.moves", { list: list(d.after) }));
    return parts.join(" ");
  };
  return strokes.map((s, i) => {
    const parts: string[] = [];
    if (i > 0) parts.push(t("strokes.lift"));
    if (s.stroke.kind === StrokeKind.Dot) {
      const where = t(isBelowLine(s.line.points) ? "strokes.dotWhere.below" : "strokes.dotWhere.above");
      parts.push(t("strokes.dot", { where }));
      if (dotTotal > 1) parts.push(t("strokes.dotCount", { n: dotIndex(i), total: dotTotal }));
    } else {
      if (s.stroke.kind === StrokeKind.Mark) parts.push(t("strokes.mark"));
      parts.push(describe(describeStroke(s.line.points, box)));
    }
    if (s.stroke.isDelayed) parts.push(t("strokes.delayed"));
    return parts.join(" ");
  });
};

/** Localised "how to move" text per stroke. */
export const useStrokeText = (strokes: PreparedStroke[]): string[] => {
  const { t } = useTranslation(Namespace.Alphabet);
  return useMemo(() => narrateStrokes(strokes, t as unknown as Translate), [strokes, t]);
};

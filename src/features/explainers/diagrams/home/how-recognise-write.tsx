/**
 * how-recognise-write: two steps, recognise (pick the right tile) then write (trace a stroke).
 * Labels: recognise, write. Arabic: letters ba ta tha.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";

const CHOICES = ["ta", "ba", "tha"].map((id) => getLetter(id)?.char ?? "");

export const howRecogniseWrite: DiagramDef = {
  labels: ["recognise", "write"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-home-how-recognise-write"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M1 1 L9 5 L1 9 Z" className="dg-fill-a" />
        </marker>
      </defs>
      {CHOICES.map((ch, i) => (
        <g key={i}>
          <rect
            x={60 + i * 150}
            y="130"
            width="130"
            height="170"
            rx="24"
            className={i === 1 ? "dg-ln-bold dg-st-a dg-fill-soft" : "dg-ln dg-fill-paper"}
          />
          <SvgArabicText text={ch} x={125 + i * 150} y={215} size={110} />
        </g>
      ))}
      <path d="M525 215 H585" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-home-how-recognise-write)" />
      <rect x="620" y="110" width="320" height="210" rx="32" className="dg-ln dg-fill-paper" />
      <path d="M660 270 H900" className="dg-ln-thin dg-st-muted dg-dash" />
      <path d="M880 200 Q860 270 790 272 Q720 274 700 200" className="dg-ln-bold dg-st-a" />
      <text x="255" y="400" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("recognise")}
      </text>
      <text x="780" y="400" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("write")}
      </text>
    </DiagramSvg>
  ),
};

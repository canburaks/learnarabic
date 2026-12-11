/**
 * no-forward-join: rā', zāy and wāw take a join from the right but never pass one on to the left.
 * Teal bar = comes in from the right; coral dashed stub + cross = the chain stops. Labels: joins, stops.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";

const IDS = ["ra", "zay", "waw"] as const;
const CENTRES = [760, 500, 240] as const;
const BAR_Y = 340;

export const noForwardJoin: DiagramDef = {
  labels: ["joins", "stops"],
  Component: ({ label }) => (
    <DiagramSvg>
      {IDS.map((id, i) => {
        const cx = CENTRES[i];
        return (
          <g key={id}>
            <SvgArabicText text={getLetter(id)?.char ?? ""} x={cx} y={165} size={190} />
            <path d={`M${cx + 85} ${BAR_Y} H${cx + 8}`} className="dg-ln-bold dg-st-a" />
            <path d={`M${cx - 8} ${BAR_Y} H${cx - 62}`} className="dg-ln-bold dg-st-b dg-dash" />
            <path
              d={`M${cx - 98} ${BAR_Y - 20} l36 40 M${cx - 62} ${BAR_Y - 20} l-36 40`}
              className="dg-ln-bold dg-st-b"
            />
          </g>
        );
      })}
      <text x="805" y="425" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("joins")}
      </text>
      <text x="165" y="425" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("stops")}
      </text>
    </DiagramSvg>
  ),
};

/**
 * digit-string: a phone number as separate digit cells, counted one by one left to right
 * and bracketed into groups.
 * Labels: digits, group. Arabic: digits from content (numbers).
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getNumber } from "@/lib/content/glossary";

const DIGIT = (id: string) => getNumber(id)?.digits ?? "";
// 0 5 0 | 1 2 3 4, drawn left to right.
const GROUPS = [
  ["n0", "n5", "n0"],
  ["n1", "n2", "n3", "n4"],
];
const CELL = 100;
const INNER_GAP = 12;
const GROUP_GAP = 50;
const WIDTH = 7 * CELL + 5 * INNER_GAP + GROUP_GAP;
const START = (1000 - WIDTH) / 2;

const cells = (() => {
  let x = START;
  let n = 0;
  return GROUPS.map((ids, gi) => {
    const x0 = x;
    const items = ids.map((id) => {
      const item = { id: `${gi}-${n}`, digit: DIGIT(id), x, n: ++n };
      x += CELL + INNER_GAP;
      return item;
    });
    const x1 = x - INNER_GAP;
    x += GROUP_GAP - INNER_GAP;
    return { gi, x0, x1, items };
  });
})();

export const digitString: DiagramDef = {
  labels: ["digits", "group"],
  Component: ({ label }) => (
    <DiagramSvg>
      <text x="500" y="72" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("digits")}
      </text>
      {cells.map((g) => (
        <g key={g.gi}>
          {g.items.map((c) => (
            <g key={c.id}>
              <rect x={c.x} y="120" width={CELL} height="140" rx="18" className="dg-ln dg-fill-paper" />
              <SvgArabicText text={c.digit} x={c.x + CELL / 2} y={190} size={100} />
              <circle cx={c.x + CELL / 2} cy="315" r="24" className="dg-fill-a" />
              <text x={c.x + CELL / 2} y="315" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-sm dg-lbl-on-a">
                {c.n}
              </text>
            </g>
          ))}
          <path d={`M${g.x0} 380 V400 H${g.x1} V380`} className="dg-ln dg-st-muted" />
          <text x={(g.x0 + g.x1) / 2} y="455" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
            {label("group")}
          </text>
        </g>
      ))}
    </DiagramSvg>
  ),
};

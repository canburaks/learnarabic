/**
 * call-reply: a greeting and its fixed reply as two speech bubbles.
 * Labels: call, reply. Arabic: "salam-alaykum" and its replyId phrase from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getPhrase } from "@/lib/content/glossary";

const CALL = getPhrase("salam-alaykum");
const CALL_TEXT = CALL?.ar ?? "";
const REPLY_TEXT = (CALL?.replyId && getPhrase(CALL.replyId)?.ar) || "";

export const callReply: DiagramDef = {
  labels: ["call", "reply"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-survival-phrases-call-reply"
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
      <rect x="330" y="60" width="610" height="190" rx="34" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={CALL_TEXT} x={635} y={140} size={90} />
      <text x="60" y="150" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("call")}
      </text>
      <path
        d="M520 252 C 520 285, 470 290, 420 306"
        className="dg-ln-bold dg-st-a"
        markerEnd="url(#arr-survival-phrases-call-reply)"
      />
      <rect x="60" y="310" width="610" height="190" rx="34" className="dg-ln dg-st-a dg-fill-soft" />
      <SvgArabicText text={REPLY_TEXT} x={365} y={390} size={90} />
      <text x="940" y="405" textAnchor="end" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("reply")}
      </text>
    </DiagramSvg>
  ),
};

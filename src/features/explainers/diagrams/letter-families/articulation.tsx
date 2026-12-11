/**
 * Where the sound is made: schematic mouth/throat side view. Places of articulation are marked
 * on the outline (accent = the lesson's hard letters, coral = the contrast). Never "sounds like":
 * only the place is shown. Letters come from letters.json. Each place is one row:
 * marker on the outline, leader line, Arabic letter, place name.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import {
  Callout,
  MouthOutline,
  PLACE,
  TONGUE_EMPHATIC,
  TONGUE_EMPHATIC_TOP,
  TONGUE_PLAIN_TOP,
  TONGUE_REST,
  MOUTH_TRANSFORM,
} from "./mouth";

const charOf = (id: string): string => getLetter(id)?.char ?? "";

/** ح / خ / ه (or ع / غ / ء): throat, uvula and voice box. Labels: throat, uvula, voicebox. */
const throatSet = (throatId: string, uvulaId: string, boxId: string): DiagramDef => ({
  labels: ["throat", "uvula", "voicebox"],
  Component: ({ label }) => (
    <DiagramSvg>
      <MouthOutline tongue={TONGUE_REST} />
      <Callout
        at={PLACE.uvula}
        to={[590, 200]}
        row={[625, 190]}
        role="a"
        text={label("uvula")}
        char={charOf(uvulaId)}
      />
      <Callout
        at={PLACE.throat}
        to={[590, 312]}
        row={[625, 310]}
        role="a"
        text={label("throat")}
        char={charOf(throatId)}
      />
      <Callout
        at={PLACE.voiceBox}
        to={[590, 430]}
        row={[625, 430]}
        role="b"
        text={label("voicebox")}
        char={charOf(boxId)}
      />
    </DiagramSvg>
  ),
});

export const articulationHhaKha = throatSet("hha", "kha", "ha");
export const articulationAynGhayn = throatSet("ayn", "ghayn", "hamza");

/** ك (soft palate) against ق (uvula, further back). Labels: softpalate, uvula. */
export const articulationKafQaf: DiagramDef = {
  labels: ["softpalate", "uvula"],
  Component: ({ label }) => (
    <DiagramSvg>
      <MouthOutline tongue={TONGUE_REST} />
      <Callout
        at={PLACE.softPalate}
        to={[410, 140]}
        row={[250, 105]}
        role="b"
        text={label("softpalate")}
        char={charOf("kaf")}
      />
      <Callout at={PLACE.uvula} to={[590, 270]} row={[625, 260]} role="a" text={label("uvula")} char={charOf("qaf")} />
    </DiagramSvg>
  ),
};

const ARROW_ID = "arr-letter-families-articulation-emphatic";

/** س (plain) against ص (emphatic): same tip place, tongue back raised. Labels: tip, back. */
export const articulationEmphatic: DiagramDef = {
  labels: ["tip", "back"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker id={ARROW_ID} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M1 1 L9 5 L1 9 Z" className="dg-fill-a" />
        </marker>
      </defs>
      <MouthOutline tongue={TONGUE_EMPHATIC} />
      <g transform={MOUTH_TRANSFORM}>
        <path d={TONGUE_PLAIN_TOP} className="dg-ln-bold dg-st-b dg-dash" />
        <path d={TONGUE_EMPHATIC_TOP} className="dg-ln-bold dg-st-a" />
        <path d="M505 345 V292" className="dg-ln-bold dg-st-a" markerEnd={`url(#${ARROW_ID})`} />
      </g>
      <Callout at={[268, 268]} to={[200, 150]} row={[110, 125]} role="b" text={label("tip")} />
      <Callout at={[560, 280]} to={[540, 160]} row={[560, 135]} role="a" text={label("back")} />
      <path d="M600 330 H670" className="dg-ln-bold dg-st-a" />
      <SvgArabicText text={charOf("sad")} x={760} y={324} size={90} className="dg-fill-a" />
      <path d="M600 430 H670" className="dg-ln-bold dg-st-b dg-dash" />
      <SvgArabicText text={charOf("sin")} x={760} y={424} size={90} className="dg-fill-b" />
    </DiagramSvg>
  ),
};

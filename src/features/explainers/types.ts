import type { ComponentType } from "react";

/** Props every explainer diagram receives. */
export interface DiagramProps {
  /** Localized diagram label for `key` (one of the diagram's `labels`). */
  label: (key: string) => string;
}

/**
 * One explainer diagram: a 1000×560 SVG drawn with the `dg-*` role classes (globals.css).
 * `labels` lists the locale keys it reads; the validator checks each card supplies them
 * under `…labels.<key>`. Arabic comes from content loaders, drawn with <SvgArabicText>.
 */
export interface DiagramDef {
  labels: readonly string[];
  Component: ComponentType<DiagramProps>;
}

/** Diagrams of one area (folder under diagrams/), keyed by name. */
export type DiagramSet = Record<string, DiagramDef>;

/** Localized text of one explainer card (markup: **bold**, *italic*, [[accent]]). */
export interface ExplainerText {
  title: string;
  kicker?: string;
  body: string;
  example?: string;
}

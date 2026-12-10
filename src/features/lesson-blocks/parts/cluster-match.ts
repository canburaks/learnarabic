import type { ShapedLetter } from "@/lib/arabic/shaping";
import { JoiningType, LetterPosition as Pos, type Letter, type LetterPosition } from "@/types/content";
import { getAllLetters } from "@/lib/content/letters";

/** Does a render cluster (lam+alif counted as one) represent this letter? */
export const clusterMatchesLetter = (cluster: ShapedLetter[], letter: Letter): boolean =>
  cluster.map((u) => u.base).join("") === letter.char;


const LETTER_BY_CHARS = new Map(getAllLetters().map((l) => [l.char, l]));

/** The Letter a render cluster stands for (lam+alif → the لا ligature entry). */
export const clusterLetter = (cluster: ShapedLetter[]): Letter | undefined =>
  LETTER_BY_CHARS.get(cluster.map((u) => u.base).join("")) ?? cluster[0].letter;

/** Positional form shown by a cluster (a lam-alif ligature only has isolated/final). */
export const clusterPosition = (cluster: ShapedLetter[]): LetterPosition =>
  cluster.length > 1 ? (cluster[0].joinsPrev ? Pos.Final : Pos.Isolated) : cluster[0].position;

export const isConnectingCluster = (cluster: ShapedLetter[]): boolean =>
  cluster[cluster.length - 1].joining === JoiningType.Dual;

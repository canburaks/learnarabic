import audioFile from "@/content/audio.json";
import type { Register } from "@/types/content";

/**
 * Bundled audio clips (LEARNING-STRATEGY.md → P5). `src/content/audio.json`
 * maps the exact Arabic text (NFC, usually voweled) to one or more recordings
 * under /public/audio. Several clips per text = several voices (variability).
 * Empty until native recordings exist (blocked on the owner — see PLAN.md).
 */
export interface AudioClip {
  /** Public path, e.g. "/audio/gulf/marhaba-f1.mp3". */
  src: string;
  /** Speaker id (for variety, e.g. "gulf-f1"). */
  speaker?: string;
  register?: Register;
}

const CLIPS = new Map(
  Object.entries((audioFile as { clips: Record<string, AudioClip[]> }).clips).map(([text, clips]) => [text.normalize("NFC"), clips]),
);

export const getClips = (text: string): AudioClip[] => CLIPS.get(text.normalize("NFC")) ?? [];
export const hasClips = (text: string): boolean => getClips(text).length > 0;

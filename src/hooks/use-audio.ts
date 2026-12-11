import { useCallback, useEffect, useState } from "react";
import { SPEECH_LANG_PREFERENCES } from "@/config/i18n";
import { AudioConfig } from "@/config/learning";
import { useSettingsStore } from "@/stores/settings-store";
import { getClips } from "@/lib/audio/clips";

const rank = (voice: SpeechSynthesisVoice) => {
  const i = SPEECH_LANG_PREFERENCES.findIndex((lang) => voice.lang.toLowerCase().startsWith(lang.toLowerCase()));
  return i === -1 ? Number.POSITIVE_INFINITY : i;
};

/** Every Arabic voice the browser offers, preferred locale first. */
const arabicVoices = (voices: SpeechSynthesisVoice[]) =>
  voices.filter((v) => Number.isFinite(rank(v))).sort((a, b) => rank(a) - rank(b));

const pickRandom = <T>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];

export interface PlayOptions {
  /**
   * Vary the speaker (and slightly the rate) on each play — high-variability
   * listening practice. Off: always the preferred clip/voice.
   */
  shouldVary?: boolean;
}

/**
 * Arabic audio: bundled clip (content/audio.json) → Web Speech voice → nothing.
 * `canPlay(text)` is false when neither exists; callers must then hide audio UI
 * or switch to their no-audio fallback (activities must stay completable).
 */
export const useAudio = () => {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const isSoundEnabled = useSettingsStore((s) => s.isSoundEnabled);
  const speechRate = useSettingsStore((s) => s.speechRate);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    const update = () => setVoices(arabicVoices(synth.getVoices()));
    update();
    synth.addEventListener("voiceschanged", update);
    return () => synth.removeEventListener("voiceschanged", update);
  }, []);

  const canSpeak = isSoundEnabled && voices.length > 0;
  const canPlay = useCallback(
    (text: string) => isSoundEnabled && (getClips(text).length > 0 || voices.length > 0),
    [isSoundEnabled, voices],
  );
  /** Distinct speakers available for this text (clips if any, else synthetic voices). */
  const speakerCount = useCallback((text: string) => getClips(text).length || voices.length, [voices]);

  const play = useCallback(
    (text: string, { shouldVary = false }: PlayOptions = {}) => {
      if (!isSoundEnabled) return;
      const clips = getClips(text);
      if (clips.length > 0) {
        window.speechSynthesis?.cancel();
        void new Audio((shouldVary ? pickRandom(clips) : clips[0]).src).play().catch(() => undefined);
        return;
      }
      if (voices.length === 0) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const voice = shouldVary ? pickRandom(voices) : voices[0];
      const jitter = shouldVary ? 1 + (Math.random() * 2 - 1) * AudioConfig.rateJitter : 1;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = speechRate * jitter;
      synth.speak(utterance);
    },
    [isSoundEnabled, voices, speechRate],
  );

  return { canSpeak, canPlay, speakerCount, play };
};

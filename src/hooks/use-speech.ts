import { useCallback, useEffect, useState } from "react";
import { SPEECH_LANG_PREFERENCES } from "@/config/i18n";
import { useSettingsStore } from "@/stores/settings-store";

const pickArabicVoice = (voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined => {
  for (const lang of SPEECH_LANG_PREFERENCES) {
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase()));
    if (match) return match;
  }
  return undefined;
};

/**
 * Arabic text-to-speech via the Web Speech API.
 * `canSpeak` is false when the browser has no Arabic voice — callers must then
 * hide audio UI (never show a button that does nothing).
 */
export const useSpeech = () => {
  const [voice, setVoice] = useState<SpeechSynthesisVoice>();
  const isSoundEnabled = useSettingsStore((s) => s.isSoundEnabled);
  const speechRate = useSettingsStore((s) => s.speechRate);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    const update = () => setVoice(pickArabicVoice(synth.getVoices()));
    update();
    synth.addEventListener("voiceschanged", update);
    return () => synth.removeEventListener("voiceschanged", update);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!voice || !isSoundEnabled) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = speechRate;
      synth.speak(utterance);
    },
    [voice, isSoundEnabled, speechRate],
  );

  return { canSpeak: Boolean(voice) && isSoundEnabled, speak };
};

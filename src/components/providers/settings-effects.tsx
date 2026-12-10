import { useEffect } from "react";
import { useSettingsStore } from "@/stores/settings-store";

/** Mirrors Arabic typography settings onto <html> as CSS variables/attributes. */
export function SettingsEffects() {
  const arabicFontScale = useSettingsStore((s) => s.arabicFontScale);
  const arabicFont = useSettingsStore((s) => s.arabicFont);
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--arabic-scale", String(arabicFontScale));
    root.dataset.arabicFont = arabicFont;
  }, [arabicFontScale, arabicFont]);
  return null;
}

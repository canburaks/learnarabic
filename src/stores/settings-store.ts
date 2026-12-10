import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { ArabicFontScale } from "@/config/learning";
import { StorageKey } from "@/stores/storage-keys";
import type { Difficulty } from "@/types/content";
import { Difficulty as DifficultyEnum } from "@/types/content";

export const ArabicFont = {
  Amiri: "amiri",
  Naskh: "naskh",
} as const;
export type ArabicFont = (typeof ArabicFont)[keyof typeof ArabicFont];

/** Writing hand, used by the stroke player (pen tilt) and the pen-hold guide. */
export const Handedness = {
  Right: "right",
  Left: "left",
} as const;
export type Handedness = (typeof Handedness)[keyof typeof Handedness];

export interface SettingsState {
  shouldShowTransliteration: boolean;
  shouldShowHarakat: boolean;
  isSoundEnabled: boolean;
  shouldColorForms: boolean;
  arabicFont: ArabicFont;
  arabicFontScale: number;
  speechRate: number;
  difficulty: Difficulty;
  handedness: Handedness;
}

interface SettingsActions {
  setSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
  toggle: (key: BooleanSettingKey) => void;
  reset: () => void;
}

export type BooleanSettingKey = {
  [K in keyof SettingsState]: SettingsState[K] extends boolean ? K : never;
}[keyof SettingsState];

export const DEFAULT_SETTINGS: SettingsState = {
  shouldShowTransliteration: true,
  shouldShowHarakat: true,
  isSoundEnabled: true,
  shouldColorForms: true,
  arabicFont: ArabicFont.Amiri,
  arabicFontScale: ArabicFontScale.default,
  speechRate: 0.8,
  difficulty: DifficultyEnum.Normal,
  handedness: Handedness.Right,
};

export const useSettingsStore = create<SettingsState & SettingsActions>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      setSetting: (key, value) => set({ [key]: value } as Partial<SettingsState>),
      toggle: (key) => set((s) => ({ [key]: !s[key] }) as Partial<SettingsState>),
      reset: () => set(DEFAULT_SETTINGS),
    }),
    {
      name: StorageKey.Settings,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

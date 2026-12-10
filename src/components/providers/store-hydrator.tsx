import { useEffect } from "react";
import { useProgressStore } from "@/stores/progress-store";
import { useSettingsStore } from "@/stores/settings-store";

/** Rehydrates persisted Zustand stores after mount (avoids SSR mismatches). */
export function StoreHydrator() {
  useEffect(() => {
    void useSettingsStore.persist.rehydrate();
    void useProgressStore.persist.rehydrate();
  }, []);
  return null;
}

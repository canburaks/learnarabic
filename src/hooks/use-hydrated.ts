import { useSyncExternalStore } from "react";
import { useProgressStore } from "@/stores/progress-store";
import { useSettingsStore } from "@/stores/settings-store";

const subscribe = (onChange: () => void) => {
  const unsubs = [
    useProgressStore.persist.onFinishHydration(onChange),
    useSettingsStore.persist.onFinishHydration(onChange),
  ];
  return () => unsubs.forEach((u) => u());
};
const getSnapshot = () =>
  useProgressStore.persist.hasHydrated() && useSettingsStore.persist.hasHydrated();
const getServerSnapshot = () => false;

/** true once persisted stores have been read from localStorage (client only). */
export const useHydrated = (): boolean =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

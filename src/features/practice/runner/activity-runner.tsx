import type { ComponentType } from "react";
import type { ActivitySpec } from "@/types/content";
import type { ActivityResult } from "@/stores/progress-store";
import { activityRegistry } from "@/features/activities/registry";
import type { ActivityComponentProps } from "@/features/activities/types";

interface ActivityRunnerProps {
  spec: ActivitySpec;
  activityKey: string;
  onComplete?: (result: ActivityResult) => void;
}

/** Renders any activity from its spec (same dispatch as lesson blocks). */
export function ActivityRunner({ spec, activityKey, onComplete }: ActivityRunnerProps) {
  const Activity = activityRegistry[spec.activity] as ComponentType<ActivityComponentProps<typeof spec.activity>>;
  return <Activity params={spec.params} activityKey={activityKey} onComplete={onComplete} />;
}

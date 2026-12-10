import type { ComponentType } from "react";
import type { ActivityParamsMap, ActivityType } from "@/types/content";
import type { ActivityResult } from "@/stores/progress-store";

export interface ActivityComponentProps<K extends ActivityType> {
  params: ActivityParamsMap[K];
  /**
   * Unique, stable key for progress tracking:
   * lessons → "<sectionId>/<lessonId>/<blockId>", practice hub → "practice/<type>".
   */
  activityKey: string;
  onComplete?: (result: ActivityResult) => void;
}

export type ActivityRegistry = {
  [K in ActivityType]: ComponentType<ActivityComponentProps<K>>;
};

/** A generated question. `itemKey` feeds the mastery store (see lib/progress/item-keys). */
export interface QuestionBase {
  id: string;
  itemKey: string;
}

/** Route builders. Never hard-code paths in components; use these. */
export const Routes = {
  home: () => "/",
  today: () => "/today",
  learn: () => "/learn",
  section: (sectionId: string) => `/learn/${sectionId}`,
  lesson: (sectionId: string, lessonId: string) => `/learn/${sectionId}/${lessonId}`,
  alphabet: () => "/alphabet",
  letter: (letterId: string) => `/alphabet/${letterId}`,
  practice: () => "/practice",
  practiceActivity: (activityType: string) => `/practice/${activityType}`,
  progress: () => "/progress",
} as const;

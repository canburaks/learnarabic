import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, CheckIcon, ClockIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Badge } from "@/components/ui/badge";
import { Namespace, sectionNamespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { LearningConfig } from "@/config/learning";
import { BlockType, type Lesson, type Section } from "@/types/content";
import { type LessonRef, lessonKey } from "@/lib/content/curriculum";
import { accuracyOf, type ActivityResult, selectIsLessonDone, useProgressStore } from "@/stores/progress-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { LessonBlockRenderer } from "@/features/lesson/lesson-block-renderer";
import { buildLessonSteps, type LessonStep, StepKind } from "@/features/lesson/player/build-steps";
import { useLessonText } from "@/features/lesson/player/use-lesson-text";
import { LessonGoals } from "@/features/lesson/player/lesson-goals";
import { StepProgress } from "@/features/lesson/player/step-progress";
import { StepNav } from "@/features/lesson/player/step-nav";
import { LessonRecap } from "@/features/lesson/player/lesson-recap";
import { ActivityActiveContext } from "@/features/activities/shell/activity-active-context";
import { ACCENT_CLASSES } from "@/lib/accents";
import { cn } from "@/lib/utils";

interface LessonViewProps {
  section: Section;
  lesson: Lesson;
  next?: LessonRef;
  prev?: LessonRef;
}

/**
 * Plays a lesson one step at a time (docs/CURRICULUM.md §3). Visited steps stay
 * mounted (hidden) so a half-finished activity survives Back / Continue.
 */
export function LessonView({ section, lesson, next, prev }: LessonViewProps) {
  const ns = sectionNamespace(section.id);
  const { t, i18n } = useTranslation([Namespace.Lesson, ns, Namespace.Curriculum]);
  const key = lessonKey(section.id, lesson.id);
  const isHydrated = useHydrated();
  const isDone = useProgressStore(selectIsLessonDone(key)) && isHydrated;
  const completeLesson = useProgressStore((s) => s.completeLesson);
  const { goals, recap } = useLessonText(ns, lesson.id);
  const steps = useMemo(() => buildLessonSteps(lesson.blocks), [lesson.blocks]);
  const [current, setCurrent] = useState(0);
  const [visited, setVisited] = useState<ReadonlySet<number>>(() => new Set([0]));
  const [results, setResults] = useState<Record<string, ActivityResult>>({});
  const topRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const hasNavigated = useRef(false);
  const context = useMemo(
    () => ({ sectionId: section.id, lessonId: lesson.id, namespace: ns }),
    [section.id, lesson.id, ns],
  );
  const accent = ACCENT_CLASSES[section.accent];

  const practiceSteps = steps.flatMap((s, i) => (s.kind === StepKind.Practice ? [{ step: s, index: i }] : []));
  const finished = practiceSteps.filter(({ step }) => results[step.id]);
  const doneStepIds = useMemo(() => new Set(Object.keys(results)), [results]);
  const accuracy =
    finished.length > 0
      ? finished.reduce((sum, { step }) => sum + accuracyOf(results[step.id]), 0) / finished.length
      : 1;
  const canComplete = finished.length === practiceSteps.length;
  const hasPassed = accuracy >= LearningConfig.lessonPassAccuracy;
  const isOnRecap = steps[current].kind === StepKind.Recap;

  const stepLabel = useCallback(
    (step: LessonStep) => {
      if (step.kind === StepKind.Recap) return t("lesson:player.recapTitle");
      const block = step.blocks.find((b) => b.type !== BlockType.Tip) ?? step.blocks[0];
      const titleKey = `lessons.${lesson.id}.blocks.${block.id}.title`;
      return i18n.exists(titleKey, { ns }) ? t(`${ns}:${titleKey}`) : t(`lesson:player.kind.${block.type}`);
    },
    [t, i18n, ns, lesson.id],
  );

  const goTo = useCallback(
    (index: number) => {
      const target = Math.min(Math.max(index, 0), steps.length - 1);
      hasNavigated.current = true;
      setCurrent(target);
      setVisited((v) => (v.has(target) ? v : new Set(v).add(target)));
      const top = topRef.current;
      if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [steps.length],
  );

  const onActivityComplete = useCallback(
    (blockId: string, result: ActivityResult) => setResults((r) => ({ ...r, [blockId]: result })),
    [],
  );

  // Move focus into the new step so keyboard shortcuts (and screen readers) start there,
  // instead of staying on the Continue button that now reads "Skip for now".
  useEffect(() => {
    if (hasNavigated.current) stepRefs.current[current]?.focus({ preventScroll: true });
  }, [current]);

  // Reaching the recap with every activity passed completes the lesson.
  useEffect(() => {
    if (isOnRecap && canComplete && hasPassed && isHydrated && !isDone) completeLesson(key, accuracy);
  }, [isOnRecap, canComplete, hasPassed, isHydrated, isDone, completeLesson, key, accuracy]);

  const currentStep = steps[current];
  const isSkippable = currentStep.kind === StepKind.Practice && !results[currentStep.id];

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10 sm:py-14">
      <header className="flex flex-col gap-4">
        <Link
          href={Routes.section(section.id)}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4" />
          {t(`curriculum:sections.${section.id}.title`)}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className={cn(accent.softBg, accent.text)}>
            {t(`curriculum:sections.${section.id}.title`)}
          </Badge>
          <Badge variant="outline">
            <ClockIcon />
            {t("lesson:minutes", { count: lesson.minutes })}
          </Badge>
          {isDone && (
            <Badge className="bg-success text-success-foreground">
              <CheckIcon />
              {t("lesson:completed")}
            </Badge>
          )}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {t(`${ns}:lessons.${lesson.id}.title`)}
        </h1>
        <p className="text-lg text-muted-foreground">{t(`${ns}:lessons.${lesson.id}.summary`)}</p>
      </header>

      <div ref={topRef} className="scroll-mt-24">
        <StepProgress steps={steps} current={current} doneStepIds={doneStepIds} stepLabel={stepLabel} onSelect={goTo} />
      </div>

      {steps.map((step, i) =>
        visited.has(i) ? (
          <ActivityActiveContext.Provider key={step.id} value={i === current}>
            <div
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              tabIndex={-1}
              hidden={i !== current}
              className="flex animate-in scroll-mt-24 flex-col gap-10 duration-300 outline-none fade-in slide-in-from-bottom-2 motion-reduce:animate-none"
            >
              {i === 0 && <LessonGoals goals={goals} />}
              {step.kind === StepKind.Recap ? (
                <LessonRecap
                  recap={recap}
                  goals={goals}
                  isDone={isDone}
                  canComplete={canComplete}
                  hasPassed={hasPassed}
                  percent={Math.round(accuracy * 100)}
                  pending={practiceSteps
                    .filter(({ step: s }) => !results[s.id])
                    .map(({ step: s, index }) => ({ stepIndex: index, label: stepLabel(s) }))}
                  next={next}
                  onComplete={() => completeLesson(key, accuracy)}
                  onJump={goTo}
                />
              ) : (
                step.blocks.map((block) => (
                  <LessonBlockRenderer
                    key={block.id}
                    block={block}
                    context={context}
                    onActivityComplete={onActivityComplete}
                  />
                ))
              )}
            </div>
          </ActivityActiveContext.Provider>
        ) : null,
      )}

      <StepNav
        canGoBack={current > 0}
        hasNext={!isOnRecap}
        isSkippable={isSkippable}
        isLastBeforeRecap={current === steps.length - 2}
        onBack={() => goTo(current - 1)}
        onNext={() => goTo(current + 1)}
      />
      {prev && current === 0 && (
        <Link
          href={Routes.lesson(prev.sectionId, prev.lessonId)}
          className="-mt-4 inline-flex items-center gap-1.5 self-start text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4" />
          {t("lesson:nav.prev")}
        </Link>
      )}
    </article>
  );
}

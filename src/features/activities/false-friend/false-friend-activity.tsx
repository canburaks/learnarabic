import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { ArabicText } from "@/components/arabic/arabic-text";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import type { ActivityComponentProps } from "@/features/activities/types";
import {
  CORRECT_CHOICE_ID,
  ChoiceRole,
  type FalseFriendQuestion,
  TRAP_CHOICE_ID,
  generateFalseFriend,
} from "@/features/activities/false-friend/generate";

/** Max answer tiles (correct + trap + decoys). */
const MAX_CHOICES = 4;

export function FalseFriendActivity({ params, activityKey, onComplete }: ActivityComponentProps<"false-friend">) {
  const { t } = useTranslation(Namespace.Activities);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateFalseFriend(params.friendIds, params.rounds),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;

  const { friend } = q;
  const textOf = (c: FalseFriendQuestion["choices"][number]) =>
    t(`false-friends:${c.friendId}.${c.role === ChoiceRole.Trap ? "lookalikeMeaning" : "arabicMeaning"}`);
  // Drop choices whose text repeats an earlier (higher priority) one, keep at most MAX_CHOICES.
  const seen = new Set<string>();
  const kept = q.choices
    .filter((c) => {
      const text = textOf(c);
      if (seen.has(text)) return false;
      seen.add(text);
      return true;
    })
    .slice(0, MAX_CHOICES);
  const choices = q.order.flatMap((id) => kept.filter((c) => c.id === id));
  const arabicMeaning = t(`false-friends:${friend.id}.arabicMeaning`);
  const lookalikeMeaning = t(`false-friends:${friend.id}.lookalikeMeaning`);
  const note = t(`false-friends:${friend.id}.note`, { defaultValue: "" });
  const isTrapPicked = session.selectedAnswer === TRAP_CHOICE_ID;

  return (
    <ActivityShell
      type={ActivityType.FalseFriend}
      session={session}
      feedback={
        <div className="flex flex-col gap-1 text-sm">
          <span>{t("falseFriend.compare", { word: friend.lookalike, lookalikeMeaning, arabicMeaning })}</span>
          {isTrapPicked && <span className="text-muted-foreground">{t("falseFriend.trapPicked")}</span>}
          {note && <span className="text-muted-foreground">{note}</span>}
        </div>
      }
    >
      <div className="flex flex-col items-center gap-8">
        <PromptCard label={t("falseFriend.ask")}>
          <div className="flex flex-col items-center gap-3">
            <ArabicText text={friend.voweled} size="display" />
            <p className="text-center text-sm text-muted-foreground">
              {t("falseFriend.lookalike", { word: friend.lookalike, lookalikeMeaning })}
            </p>
          </div>
        </PromptCard>
        <div className="w-full">
          <ChoiceGrid
            columns={2}
            selectedId={session.selectedAnswer}
            correctId={CORRECT_CHOICE_ID}
            onSelect={(id) => session.submit(id === CORRECT_CHOICE_ID, id)}
            choices={choices.map((c) => ({ id: c.id, content: textOf(c), label: textOf(c) }))}
          />
        </div>
      </div>
    </ActivityShell>
  );
}

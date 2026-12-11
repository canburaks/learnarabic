import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, SlidersHorizontalIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { ActivityType } from "@/types/content";
import { Button } from "@/components/ui/button";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { PageHeading } from "@/components/layout/page-container";
import { practiceActivityKey } from "@/features/practice/constants";
import { buildPracticeSpec } from "@/features/practice/lib/build-spec";
import { createDefaultSelection } from "@/features/practice/lib/default-selection";
import { PracticeConfigPanel } from "@/features/practice/config/practice-config-panel";
import { ActivityRunner } from "@/features/practice/runner/activity-runner";
import { useAudience } from "@/hooks/use-audience";

/** Configuration panel → running activity for one practice type. */
export function PracticeActivityView({ type }: { type: ActivityType }) {
  const { t } = useTranslation([Namespace.Practice, Namespace.Activities]);
  const [selection, setSelection] = useState(createDefaultSelection);
  const audience = useAudience();
  const [runId, setRunId] = useState<number | null>(null);
  const spec = useMemo(() => buildPracticeSpec(type, selection, audience), [type, selection, audience]);
  // The run keeps its own snapshot so tweaking the panel never alters a running session.
  const [runSpec, setRunSpec] = useState(spec);
  const isRunning = runId !== null && runSpec !== null;

  const start = () => {
    setRunSpec(spec);
    setRunId((id) => (id ?? 0) + 1);
  };

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={Routes.practice()}
        className="inline-flex items-center gap-1.5 self-start text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        {t("practice:page.title")}
      </Link>
      <PageHeading
        title={t(`activities:types.${type}.title`)}
        description={t(`activities:types.${type}.description`)}
      />
      {isRunning && runSpec ? (
        <div className="flex flex-col gap-4">
          <Button variant="outline" className="self-start" onClick={() => setRunId(null)}>
            <SlidersHorizontalIcon />
            {t("practice:config.change")}
          </Button>
          <ActivityRunner key={runId} spec={runSpec} activityKey={practiceActivityKey(type)} />
        </div>
      ) : (
        <PracticeConfigPanel
          type={type}
          selection={selection}
          onChange={setSelection}
          isStartable={spec !== null}
          onStart={start}
        />
      )}
    </div>
  );
}

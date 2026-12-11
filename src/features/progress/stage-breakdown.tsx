import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { ItemKind } from "@/types/content";
import { isDue } from "@/lib/progress/scheduler";
import type { ReviewItem } from "@/lib/progress/review-queue";

const KIND_ORDER: readonly ItemKind[] = Object.values(ItemKind);

interface KindRow {
  kind: ItemKind;
  learned: number;
  learning: number;
  due: number;
}

/** Learned / learning / due counts per content kind. */
export function StageBreakdown({ items, now }: { items: ReviewItem[]; now: number }) {
  const { t } = useTranslation(Namespace.Progress);
  const rows: KindRow[] = KIND_ORDER.map((kind) => {
    const ofKind = items.filter((i) => i.kind === kind);
    const learned = ofKind.filter((i) => i.isLearned).length;
    return { kind, learned, learning: ofKind.length - learned, due: ofKind.filter((i) => isDue(i.record, now)).length };
  }).filter((r) => r.learned + r.learning > 0);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold">{t("stages.title")}</h2>
        <p className="text-sm text-muted-foreground">{t("stages.description")}</p>
      </div>
      {rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t("stages.empty")}</p>
      ) : (
        <div className="overflow-x-auto rounded-3xl border bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs text-muted-foreground">
                <th className="p-3 font-medium" />
                <th className="p-3 text-right font-medium">{t("stages.learned")}</th>
                <th className="p-3 text-right font-medium">{t("stages.learning")}</th>
                <th className="p-3 text-right font-medium">{t("stages.due")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.kind} className="border-b last:border-0">
                  <td className="p-3 font-medium">{t(`stages.kind.${r.kind}`)}</td>
                  <td className="p-3 text-right tabular-nums">{r.learned}</td>
                  <td className="p-3 text-right tabular-nums">{r.learning}</td>
                  <td className="p-3 text-right tabular-nums">{r.due}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

// Temporary placeholder used by the registry until an activity is implemented.
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";

export function PendingActivity() {
  const { t } = useTranslation(Namespace.Common);
  return <div className="text-muted-foreground rounded-2xl border border-dashed p-6 text-sm">{t("status.comingSoon")}</div>;
}

import { InboxIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Card, CardContent } from "@/components/ui/card";
import { Namespace } from "@/config/i18n";

/** Friendly placeholder when an activity has no usable content for its params. */
export function EmptyActivity() {
  const { t } = useTranslation(Namespace.Activities);
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
        <span className="bg-muted text-muted-foreground grid size-12 place-items-center rounded-full">
          <InboxIcon className="size-6" />
        </span>
        <h3 className="text-lg font-semibold">{t("empty.title")}</h3>
        <p className="text-muted-foreground max-w-sm text-sm">{t("empty.description")}</p>
      </CardContent>
    </Card>
  );
}

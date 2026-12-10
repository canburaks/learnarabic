import { Trash2Icon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Namespace } from "@/config/i18n";
import { useProgressStore } from "@/stores/progress-store";

export function ResetProgressDialog() {
  const { t } = useTranslation(Namespace.Progress);
  const resetProgress = useProgressStore((s) => s.resetProgress);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Trash2Icon />
          {t("reset.trigger")}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("reset.title")}</DialogTitle>
          <DialogDescription>{t("reset.description")}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">{t("reset.cancel")}</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive" onClick={resetProgress}>
              {t("reset.confirm")}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

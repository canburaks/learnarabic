import { useTranslation } from "next-i18next/pages";
import { Register } from "@/types/content";
import { Badge } from "@/components/ui/badge";
import { Namespace } from "@/config/i18n";

/** MSA / Gulf / both marker for a phrase. */
export function RegisterBadge({ register }: { register: Register }) {
  const { t } = useTranslation(Namespace.Activities);
  return <Badge variant={register === Register.Gulf ? "default" : "secondary"}>{t(`register.${register}`)}</Badge>;
}

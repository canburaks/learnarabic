import Head from "next/head";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";

interface PageHeadProps {
  /** Already-translated title (without brand suffix). */
  title?: string;
  description?: string;
}

export function PageHead({ title, description }: PageHeadProps) {
  const { t } = useTranslation(Namespace.Common);
  const fullTitle = title ? t("meta.titleTemplate", { title }) : t("meta.defaultTitle");
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description ?? t("meta.defaultDescription")} />
      <meta property="og:title" content={fullTitle} />
    </Head>
  );
}

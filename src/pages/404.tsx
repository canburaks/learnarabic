import type { GetStaticProps } from "next";
import Link from "next/link";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { loadTranslations } from "@/lib/i18n/translations";
import { PageHead } from "@/components/layout/page-head";
import { PageContainer } from "@/components/layout/page-container";
import { ArabicText } from "@/components/arabic/arabic-text";

export default function NotFoundPage() {
  const { t } = useTranslation(Namespace.Common);
  return (
    <>
      <PageHead title={t("notFound.title")} isIndexable={false} />
      <PageContainer className="flex flex-col items-center gap-6 py-24 text-center">
        <ArabicText text={t("notFound.glyph")} size="hero" className="text-primary/30" />
        <h1 className="text-3xl font-bold">{t("notFound.title")}</h1>
        <p className="text-muted-foreground">{t("notFound.description")}</p>
        <Button asChild>
          <Link href={Routes.home()}>{t("notFound.cta")}</Link>
        </Button>
      </PageContainer>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await loadTranslations(locale)) },
});

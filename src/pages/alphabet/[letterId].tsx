import type { GetStaticPaths, GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { LEARNING_NAMESPACES, LOCALES, Namespace } from "@/config/i18n";
import { getLetter, getLetterIds, requireLetter } from "@/lib/content/letters";
import { loadTranslations } from "@/lib/i18n/translations";
import { PageHead } from "@/components/layout/page-head";
import { PageContainer } from "@/components/layout/page-container";
import { LetterPageView } from "@/features/alphabet/letter-page-view";

interface LetterPageProps {
  letterId: string;
}

export default function LetterPage({ letterId }: LetterPageProps) {
  const { t } = useTranslation([Namespace.Letters, Namespace.Alphabet]);
  const letter = requireLetter(letterId);
  const name = t(`letters:${letter.id}.name`, { defaultValue: letter.translit });
  return (
    <>
      <PageHead
        title={`${letter.char} ${name}`}
        description={t("alphabet:letter.metaDescription", { name })}
        isIndexable={letter.isCore}
      />
      <PageContainer>
        <LetterPageView key={letter.id} letter={letter} />
      </PageContainer>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getLetterIds().flatMap((letterId) => LOCALES.map((locale) => ({ params: { letterId }, locale }))),
  fallback: false,
});

export const getStaticProps: GetStaticProps<LetterPageProps> = async ({ locale, params }) => {
  const letterId = String(params?.letterId);
  if (!getLetter(letterId)) return { notFound: true };
  return { props: { letterId, ...(await loadTranslations(locale, LEARNING_NAMESPACES)) } };
};

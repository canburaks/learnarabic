import Head from "next/head";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";
import { DEFAULT_LOCALE, LOCALES, Locale, Namespace, asLocale } from "@/config/i18n";
import { HREFLANG_DEFAULT, OG_LOCALES, SITE_URL } from "@/config/site";

interface PageHeadProps {
  /** Already-translated title (without brand suffix). */
  title?: string;
  description?: string;
  /** Locales this page exists in (alternate links). Defaults to every locale. */
  locales?: readonly Locale[];
}

/** Path of a page in a locale: the default locale has no prefix. */
function localizedUrl(origin: string, path: string, locale: Locale): string {
  const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  const suffix = path === "/" ? (prefix ? "" : "/") : path;
  return `${origin}${prefix}${suffix}`;
}

export function PageHead({ title, description, locales = LOCALES }: PageHeadProps) {
  const { t } = useTranslation(Namespace.Common);
  const { asPath, locale: routerLocale } = useRouter();
  const locale = asLocale(routerLocale);
  const fullTitle = title ? t("meta.titleTemplate", { title }) : t("meta.defaultTitle");
  const text = description ?? t("meta.defaultDescription");
  const path = asPath.split(/[?#]/)[0] || "/";
  const origin = SITE_URL;
  const url = origin ? localizedUrl(origin, path, locale) : undefined;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta key="description" name="description" content={text} />
      <meta key="og:title" property="og:title" content={fullTitle} />
      <meta key="og:description" property="og:description" content={text} />
      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:site_name" property="og:site_name" content={t("brand.name")} />
      <meta key="og:locale" property="og:locale" content={OG_LOCALES[locale]} />
      {locales
        .filter((other) => other !== locale)
        .map((other) => (
          <meta key={`og:locale:alternate:${other}`} property="og:locale:alternate" content={OG_LOCALES[other]} />
        ))}
      <meta key="twitter:card" name="twitter:card" content="summary" />
      {origin && url && (
        <>
          <link key="canonical" rel="canonical" href={url} />
          <meta key="og:url" property="og:url" content={url} />
          {locales.map((other) => (
            <link
              key={`alternate:${other}`}
              rel="alternate"
              hrefLang={other}
              href={localizedUrl(origin, path, other)}
            />
          ))}
          <link
            key={`alternate:${HREFLANG_DEFAULT}`}
            rel="alternate"
            hrefLang={HREFLANG_DEFAULT}
            href={localizedUrl(origin, path, DEFAULT_LOCALE)}
          />
        </>
      )}
    </Head>
  );
}

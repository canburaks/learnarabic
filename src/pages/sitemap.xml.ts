import type { GetServerSideProps } from "next";
import { DEFAULT_LOCALE } from "@/config/i18n";
import { buildSitemap } from "@/lib/seo/sitemap";

/** /sitemap.xml: the response is written in getServerSideProps, so nothing renders here. */
export default function Sitemap() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ locale, res }) => {
  // One sitemap covers every locale; /en/sitemap.xml must not be a duplicate.
  if (locale !== DEFAULT_LOCALE) return { notFound: true };
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=86400");
  res.end(buildSitemap());
  return { props: {} };
};

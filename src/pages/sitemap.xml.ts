import type { GetServerSideProps } from "next";
import { buildSitemap } from "@/lib/seo/sitemap";

/**
 * /sitemap.xml: the response is written in getServerSideProps, so nothing renders here.
 * One sitemap covers every locale; /en/sitemap.xml serves the same file (`notFound` is a 500 there on Vercel).
 */
export default function Sitemap() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=86400");
  res.end(buildSitemap());
  return { props: {} };
};

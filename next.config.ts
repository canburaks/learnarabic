import type { NextConfig } from "next";
import i18nConfig from "./next-i18next.config.js";

const nextConfig: NextConfig = {
  i18n: i18nConfig.i18n,
  reactStrictMode: true,
  // Build type-checks with a config that ignores the dev server's generated
  // types (.next/dev), which otherwise duplicate .next/types while `next dev` runs.
  typescript: { tsconfigPath: "tsconfig.build.json" },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

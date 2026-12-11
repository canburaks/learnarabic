import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import "@fontsource/noto-naskh-arabic/400.css";
import "@fontsource/noto-naskh-arabic/600.css";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { appWithTranslation } from "next-i18next/pages";
import { AppProviders } from "@/components/providers/app-providers";
import { SiteLayout, type PageLocalesProps } from "@/components/layout/site-layout";

function App({ Component, pageProps }: AppProps) {
  return (
    <AppProviders>
      <SiteLayout pageLocales={(pageProps as PageLocalesProps).pageLocales}>
        <Component {...pageProps} />
      </SiteLayout>
    </AppProviders>
  );
}

export default appWithTranslation(App);

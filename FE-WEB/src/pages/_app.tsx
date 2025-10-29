// pages/_app.tsx
import { JSX, useMemo } from 'react';
import Head from 'next/head';
import type { AppProps } from 'next/app';
import type { EmotionCache } from '@emotion/react';
import { CacheProvider } from '@emotion/react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { I18nProvider } from 'next-localization';
import { useRouter } from 'next/router';

import Bootstrap from 'src/Bootstrap';
import { SitecorePageProps } from '@sitecore-content-sdk/nextjs';
import scConfig from 'sitecore.config';

import createEmotionCache from '../createEmotionCache';
import createEmotionCacheRtl from '../createEmotionCacheRtl';
import { makeTheme } from '../theme';

import 'assets/main.css';

// Client-side Emotion caches (separate for LTR/RTL so we can switch by locale)
const clientCacheLTR = createEmotionCache();
const clientCacheRTL = createEmotionCacheRtl();

type MyAppProps = AppProps<SitecorePageProps> & {
  emotionCache?: EmotionCache;
};

function App({ Component, pageProps }: MyAppProps): JSX.Element {
  const router = useRouter();

  // Resolve locale preference: Sitecore page locale -> Next router locale -> default
  const finalLocale = pageProps.page?.locale || router.locale || scConfig.defaultLanguage || 'en';

  const isRTL = finalLocale?.toLowerCase().startsWith('ar');
  const cache = isRTL ? clientCacheRTL : clientCacheLTR;

  // Build MUI theme with direction based on locale (prevents hydration warnings)
  const theme = useMemo(() => makeTheme(isRTL ? 'rtl' : 'ltr'), [isRTL]);

  const { dictionary, ...rest } = pageProps;

  return (
    <CacheProvider value={cache}>
      <Head>
        {/* Important for consistent MUI layout on mobile */}
        <meta name="viewport" content="initial-scale=1, width=device-width" />
      </Head>

      {/* Keep Bootstrap as-is for Sitecore JSS bootstrapping */}
      <Bootstrap {...pageProps} />

      {/* i18n dictionary provider (as you already had) */}
      <I18nProvider lngDict={dictionary} locale={finalLocale}>
        {/* MUI theme + baseline styles */}
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Component {...rest} />
        </ThemeProvider>
      </I18nProvider>
    </CacheProvider>
  );
}

export default App;

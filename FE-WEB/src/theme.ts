/* eslint-disable @typescript-eslint/no-explicit-any */
// src/theme.ts
import { createTheme, ThemeOptions } from '@mui/material/styles';

// You can pass direction at runtime (ltr/rtl)
export const makeTheme = (direction: 'ltr' | 'rtl' = 'ltr') => {
  const options: ThemeOptions = {
    direction,
    palette: {
      mode: 'light',
      primary: { main: '#0B5FFF' },
      secondary: { main: '#00A77F' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          // Keep Sitecore EE safe: avoid resetting contenteditable borders, etc.
          '[contenteditable="true"]': { outline: 'none' },
        },
      },
    },
  };

  const theme = createTheme(options);

  // Provide ssrMatchMedia to stabilize useMediaQuery on first paint (no hydration warnings)
  // Usage: useMediaQuery('(prefers-color-scheme: dark)', { ssrMatchMedia: theme.props?.MuiUseMediaQuery?.ssrMatchMedia })
  (theme as any).props = {
    MuiUseMediaQuery: {
      ssrMatchMedia: (query: string) => ({
        matches: query.includes('prefers-color-scheme: dark') ? false : false,
      }),
    },
  };

  return theme;
};

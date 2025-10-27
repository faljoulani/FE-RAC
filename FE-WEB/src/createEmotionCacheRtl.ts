// src/createEmotionCacheRtl.ts
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';

export default function createEmotionCacheRtl() {
  return createCache({ key: 'mui-rtl', prepend: true, stylisPlugins: [rtlPlugin] });
}

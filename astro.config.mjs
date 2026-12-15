import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const isProdIndexable = process.env.PUBLIC_INDEXABLE === 'true';
const outDir = process.env.ASTRO_OUT_DIR || (isProdIndexable ? './dist-prod' : './dist');

const NOINDEX_BRAND_SLUGS = [
  'weituyun',
  'wuyoulianjie',
  'ermaoyun',
  'kuajie',
  'feiv',
  'laddercloud',
  'wavenet',
  'lingdongyun',
  'yinxingren',
  'quanqiuyun',
];

export default defineConfig({
  site: 'https://tizicha.mom',
  outDir,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        if (
          page === 'https://tizicha.mom/search/' ||
          page === 'https://tizicha.mom/404/' ||
          page === 'https://tizicha.mom/404.html'
        ) {
          return false;
        }
        for (const slug of NOINDEX_BRAND_SLUGS) {
          if (page === `https://tizicha.mom/brands/${slug}/`) return false;
        }
        return true;
      },
    }),
  ],
});

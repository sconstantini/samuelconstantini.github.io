// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Short links for recruiting profiles. Each one redirects to the home page
// with UTM tags, so Umami shows where each visit came from.
// To add a new platform: add a line here, e.g. 'indeed': 'indeed'.
const shortLinks = {
  in: { source: 'linkedin', medium: 'profile' },
  jobly: { source: 'jobly', medium: 'profile' },
  wellfound: { source: 'wellfound', medium: 'profile' },
  cv: { source: 'cv', medium: 'pdf' },
  mail: { source: 'email', medium: 'signature' },
  gh: { source: 'github', medium: 'profile' },
};

const redirects = Object.fromEntries(
  Object.entries(shortLinks).map(([path, { source, medium }]) => [
    `/${path}`,
    `/?utm_source=${source}&utm_medium=${medium}`,
  ]),
);

const shortLinkPaths = new Set(Object.keys(shortLinks).map((p) => `/${p}/`));

export default defineConfig({
  site: 'https://samuelconstantini.com',
  redirects,
  integrations: [
    sitemap({
      filter: (page) => !shortLinkPaths.has(new URL(page).pathname),
    }),
  ],
});

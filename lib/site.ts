// Site constants. BASE_PATH must match basePath in next.config.mjs and assets.base_path in wrangler.jsonc.
export const BASE_PATH = '/blog/tech';
export const ORIGIN = 'https://oriz.in';
export const SITE_URL = `${ORIGIN}${BASE_PATH}/`;

export const SITE = {
  name: 'Oriz Tech',
  tagline: 'Tech how-to, gadgets and digital safety, India first.',
  description:
    'Plain guides to phones, laptops, home Wi-Fi, backups, developer skills, privacy and scam defence in India, with official sources and dates.',
  locale: 'en_IN',
  author: 'Chirag Singhal',
} as const;

/** Site path with the base path: `withBase('/x/')` is `/blog/tech/x/`. */
export function withBase(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean === '/' ? `${BASE_PATH}/` : `${BASE_PATH}${clean}`;
}

/** Absolute URL on oriz.in for a site path given without the base path. */
export function absoluteUrl(path: string): string {
  return new URL(withBase(path), ORIGIN).href;
}

/** Links to other oriz.in apps (money, cards and so on) are absolute, so they also work on the preview host. */
export function orizUrl(path: string): string {
  return new URL(path, ORIGIN).href;
}

const DATE = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** `2026-12-11` becomes `11 Dec 2026`. */
export function formatDate(iso: string): string {
  return DATE.format(new Date(`${iso}T00:00:00Z`));
}

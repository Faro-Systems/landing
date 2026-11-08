export const locales = ['en', 'es', 'pap', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const i18n = {
  defaultLocale,
  locales: [...locales] as Locale[],
  routing: { prefixDefaultLocale: true },
} as const;

export const site = {
  name: 'Faro Systems',
  url: 'https://farosystems.io',
  ogLocale: 'en_US',
} as const;

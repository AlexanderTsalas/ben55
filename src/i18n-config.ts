export const i18n = {
    defaultLocale: 'el',
    locales: ['el', 'en', 'fr', 'it', 'ru'],
} as const;

export type Locale = (typeof i18n)['locales'][number];

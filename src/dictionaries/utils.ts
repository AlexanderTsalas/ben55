import 'server-only'
import type { Locale } from '@/i18n-config'

const dictionaries = {
    el: () => import('./el.json').then((module) => module.default),
    en: () => import('./en.json').then((module) => module.default),
    fr: () => import('./fr.json').then((module) => module.default),
    it: () => import('./it.json').then((module) => module.default),
    ru: () => import('./ru.json').then((module) => module.default),
}

export const getDictionary = async (locale: Locale) => dictionaries[locale]?.() ?? dictionaries.el()

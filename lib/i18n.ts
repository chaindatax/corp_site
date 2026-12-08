import type {Content} from '@/content/types'
import fr from '@/content/fr'
import en from '@/content/en'
import type {Locale} from '@/lib/locales'

export {locales, defaultLocale, isLocale, negotiateLocale} from '@/lib/locales'
export type {Locale} from '@/lib/locales'

export const SITE_URL = 'https://www.chaindatax.com'

const contents: Record<Locale, Content> = {fr, en}

export function getContent(lang: Locale): Content {
    return contents[lang]
}

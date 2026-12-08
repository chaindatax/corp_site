// Locale helpers with no content imports: safe for client components and proxy.ts.
export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

export function isLocale(value: string): value is Locale {
    return (locales as readonly string[]).includes(value)
}

/**
 * Picks the best supported locale from an Accept-Language header
 * (e.g. "en-US,en;q=0.9,fr;q=0.8"). Falls back to the default locale (fr).
 */
export function negotiateLocale(acceptLanguage: string | null): Locale {
    if (!acceptLanguage) return defaultLocale

    const ranked = acceptLanguage
        .split(',')
        .map((part, index) => {
            const [tag, ...params] = part.trim().split(';')
            const qParam = params.find((p) => p.trim().startsWith('q='))
            const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1
            return {lang: tag.trim().toLowerCase().split('-')[0], q: Number.isNaN(q) ? 0 : q, index}
        })
        .filter((entry) => entry.q > 0)
        .sort((a, b) => b.q - a.q || a.index - b.index)

    const match = ranked.find((entry) => isLocale(entry.lang))
    return match ? (match.lang as Locale) : defaultLocale
}

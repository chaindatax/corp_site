import type {MetadataRoute} from 'next'
import {locales, SITE_URL} from '@/lib/i18n'

export default function sitemap(): MetadataRoute.Sitemap {
    const languages = Object.fromEntries(locales.map((lang) => [lang, `${SITE_URL}/${lang}`]))

    return locales.map((lang) => ({
        url: `${SITE_URL}/${lang}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates: {languages},
    }))
}

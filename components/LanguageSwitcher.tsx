'use client'

import {useRouter} from 'next/navigation'
import {locales, type Locale} from '@/lib/locales'

interface Props {
    lang: Locale
    label: string
    className?: string
}

/** FR | EN links that keep the current anchor (e.g. /fr#cto -> /en#cto). */
export default function LanguageSwitcher({lang, label, className}: Props) {
    const router = useRouter()

    return (
        <nav aria-label={label} className={`flex items-center gap-2 ${className ?? ''}`}>
            {locales.map((locale, index) => (
                <span key={locale} className={'flex items-center gap-2'}>
                    {index > 0 && <span aria-hidden>|</span>}
                    {locale === lang ? (
                        <span aria-current={'true'} className={'font-bold uppercase'}>{locale}</span>
                    ) : (
                        <a href={`/${locale}`} hrefLang={locale} lang={locale}
                           className={'uppercase opacity-70 hover:opacity-100'}
                           onClick={(e) => {
                               e.preventDefault()
                               router.push(`/${locale}${window.location.hash}`)
                           }}>
                            {locale}
                        </a>
                    )}
                </span>
            ))}
        </nav>
    )
}

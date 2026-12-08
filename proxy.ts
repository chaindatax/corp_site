import {NextResponse} from 'next/server'
import type {NextRequest} from 'next/server'
import {locales, negotiateLocale} from '@/lib/locales'

/**
 * Redirects any path without a locale prefix (e.g. "/") to /fr or /en,
 * based on the browser's Accept-Language header (French by default).
 */
export function proxy(request: NextRequest) {
    const {pathname, search} = request.nextUrl
    const hasLocale = locales.some((lang) => pathname === `/${lang}` || pathname.startsWith(`/${lang}/`))
    if (hasLocale) return NextResponse.next()

    const lang = negotiateLocale(request.headers.get('accept-language'))
    const target = new URL(`/${lang}${pathname === '/' ? '' : pathname}${search}`, request.url)
    const response = NextResponse.redirect(target, 307)
    response.headers.set('Vary', 'Accept-Language')
    return response
}

export const config = {
    // Skip Next internals, API routes, metadata routes and any file with an extension (public assets).
    matcher: ['/((?!_next|api|sitemap\\.xml|robots\\.txt|favicon\\.ico|.*\\..*).*)'],
}

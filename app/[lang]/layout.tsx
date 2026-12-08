import '@/styles/globals.css'
import type {Metadata, Viewport} from 'next'
import localFont from 'next/font/local'
import {notFound} from 'next/navigation'
import Navbar from '@/components/Navbar'
import {getContent, isLocale, locales, SITE_URL} from '@/lib/i18n'

const neueHaasFont = localFont({
    src: [
        {path: '../../public/fonts/NeueHaasDisplayXThin.ttf', weight: '100'},
        {path: '../../public/fonts/NeueHaasDisplayThin.ttf', weight: '200'},
        {path: '../../public/fonts/NeueHaasDisplayLight.ttf', weight: '300'},
        {path: '../../public/fonts/NeueHaasDisplayRoman.ttf', weight: '400'},
        {path: '../../public/fonts/NeueHaasDisplayMedium.ttf', weight: '500'},
        {path: '../../public/fonts/NeueHaasDisplayBold.ttf', weight: '700'},
        {path: '../../public/fonts/NeueHaasDisplayBlack.ttf', weight: '900'},
    ],
    variable: '--font-neuehaas',
})

export const dynamicParams = false

export function generateStaticParams() {
    return locales.map((lang) => ({lang}))
}

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
}

export async function generateMetadata({params}: LayoutProps<'/[lang]'>): Promise<Metadata> {
    const {lang} = await params
    if (!isLocale(lang)) return {}
    const {meta} = getContent(lang)

    return {
        metadataBase: new URL(SITE_URL),
        title: meta.title,
        description: meta.description,
        alternates: {
            canonical: `/${lang}`,
            languages: {
                fr: '/fr',
                en: '/en',
                'x-default': '/',
            },
        },
        openGraph: {
            type: 'website',
            url: `/${lang}`,
            siteName: 'ChainDataX',
            title: meta.title,
            description: meta.description,
            locale: meta.ogLocale,
        },
        twitter: {
            card: 'summary_large_image',
            title: meta.title,
            description: meta.description,
        },
        icons: {icon: '/favicon.ico'},
    }
}

export default async function RootLayout({children, params}: LayoutProps<'/[lang]'>) {
    const {lang} = await params
    if (!isLocale(lang)) notFound()
    const content = getContent(lang)

    return (
        <html lang={lang}>
        <body className={`${neueHaasFont.variable} font-sans`}>
        <Navbar lang={lang} nav={content.nav} contact={content.contact}/>
        <main>{children}</main>
        </body>
        </html>
    )
}

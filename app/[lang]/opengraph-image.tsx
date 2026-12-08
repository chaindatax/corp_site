import {ImageResponse} from 'next/og'
import {getContent, isLocale, locales} from '@/lib/i18n'

export const alt = 'ChainDataX'
export const size = {width: 1200, height: 630}
export const contentType = 'image/png'

export function generateStaticParams() {
    return locales.map((lang) => ({lang}))
}

export default async function OpengraphImage({params}: { params: Promise<{ lang: string }> }) {
    const {lang} = await params
    const {hero, meta} = getContent(isLocale(lang) ? lang : 'fr')

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '80px',
                    background: '#000',
                    color: '#fff',
                    fontFamily: 'sans-serif',
                }}
            >
                <div style={{fontSize: 72, fontWeight: 700}}>ChainDataX</div>
                <div style={{fontSize: 44, marginTop: 24, color: '#facc15'}}>{hero.heading}</div>
                <div style={{fontSize: 30, marginTop: 32, color: '#d1d5db'}}>{meta.description}</div>
            </div>
        ),
        size,
    )
}

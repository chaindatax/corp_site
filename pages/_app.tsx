import '@/styles/globals.scss'
import type {AppProps} from 'next/app'
import Navbar from "@/components/navbar";
import localFont from 'next/font/local';

const neueHaasFont = localFont({
    src: [
        {
            path: '../public/fonts/NeueHaasDisplayXThin.ttf',
            weight: '100'
        }, {
            path: '../public/fonts/NeueHaasDisplayThin.ttf',
            weight: '200'
        }, {
            path: '../public/fonts/NeueHaasDisplayLight.ttf',
            weight: '300'
        }, {
            path: '../public/fonts/NeueHaasDisplayRoman.ttf',
            weight: '400'
        }, {
            path: '../public/fonts/NeueHaasDisplayMedium.ttf',
            weight: '500'
        }, {
            path: '../public/fonts/NeueHaasDisplayBold.ttf',
            weight: '700'
        },
        {
            path: '../public/fonts/NeueHaasDisplayBlack.ttf',
            weight: '900'
        }
    ],
    variable: '--font-neuehaas'
})

export default function App({Component, pageProps}: AppProps) {
    return (
        <main className={`${neueHaasFont.variable} font-sans`}>
            <Navbar/>
            <Component {...pageProps} />
        </main>
    )
}

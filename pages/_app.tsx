import '@/styles/globals.css'
import type {AppProps} from 'next/app'
import Navbar from "@/components/Navbar";
import localFont from 'next/font/local';
import {useEffect} from "react";
import { Encode_Sans_Condensed, Inter_Tight, Kanit } from 'next/font/google'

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

const inter = Inter_Tight({
    subsets: ['latin'],
    variable: '--font-inter'
})

const condensed = Encode_Sans_Condensed({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-condensed'
})

const kanit = Kanit({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-kanit'
})

export default function App({Component, pageProps}: AppProps) {

    useEffect(() => {
        console.log("%cWelcome to ChainDataX", 'font-size: 20px; background-color:blue; color:white')
        console.log("%contact us at : contact (at) chaindatax (dot) com", 'font-size: 15px; background-color:blue; color:white')
    }, []);


    return (
        <main className={`${neueHaasFont.variable} ${inter.variable} ${condensed.variable} ${kanit.variable} font-sans`}>
            <Navbar/>
            <Component {...pageProps} />
        </main>
    )
}

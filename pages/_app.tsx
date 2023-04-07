import '@/styles/globals.css'
import type {AppProps} from 'next/app'
import Navbar from "@/components/Navbar";
import localFont from 'next/font/local';
import {useEffect} from "react";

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

    useEffect(() => {
        console.log("%cWelcome to ChainDataX", 'font-size: 20px; background-color:blue; color:white')
        console.log("%ccontact us at : contact (at) chaindatax (dot) com", 'font-size: 15px; background-color:blue; color:white')
    }, []);


    return (
        <main className={`${neueHaasFont.variable} font-sans`}>
            <Navbar/>
            <Component {...pageProps} />
        </main>
    )
}

'use client'

import {useState} from 'react'
import ContactModal from '@/components/ContactModal'
import type {Content} from '@/content/types'

interface Props {
    hero: Content['hero']
    contact: Content['contact']
}

export default function Hero({hero, contact}: Props) {
    const [modalOn, setModalOn] = useState(false)

    return (
        <section id={'hero'} className={'relative'}>
            <video autoPlay loop muted playsInline controls={false} aria-hidden
                   className={'absolute inset-0 w-full h-screen object-cover'}>
                <source src={'https://d1h0qth09443fp.cloudfront.net/public/Splash.mp4'} type={'video/mp4'}/>
            </video>
            <div className={'flex items-center justify-center h-screen mb-24'}>
                {/* overlay */}
                <div className={'absolute inset-0 bg-black/70'}/>

                <div className={'p-5 text-white z-[2]'}>
                    <h1 className={'tracking-wider'}>{hero.heading}</h1>
                    <p className={'tracking-wider'}>{hero.message}</p>
                    <button type={'button'} className={'tracking-wider px-8 py-2 border hover:bg-gray-500 mt-5'}
                            onClick={() => setModalOn(true)}>
                        {hero.cta}
                    </button>
                </div>
            </div>
            {modalOn && <ContactModal labels={contact} onClose={() => setModalOn(false)}/>}
        </section>
    )
}

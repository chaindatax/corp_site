import Link from 'next/link'
import {TfiLinkedin} from 'react-icons/tfi'
import type {Content} from '@/content/types'

interface Props {
    about: Content['about']
}

export default function About({about}: Props) {
    return (
        <section id={'about'} className={'my-24 w-full custom-content-default scroll-mt-20'}>
            <div className={'mx-5'}>
                <h2 className={'text-black mb-8'}>{about.title}</h2>
                <p className={'text-black'}>{about.text}</p>
                <ul className={'mt-8 grid grid-cols-1 md:grid-cols-3 gap-6'}>
                    {about.highlights.map((highlight, index) => (
                        <li key={index} className={'border-l-4 border-blue-500 pl-4 text-gray-600'}>{highlight}</li>
                    ))}
                </ul>
                <Link href={about.linkedinUrl} target={'_blank'} rel={'noopener noreferrer'}
                      className={'inline-flex items-center mt-10 py-2 px-4 rounded bg-blue-600 hover:bg-black text-white font-bold'}>
                    <TfiLinkedin className={'mr-3'} aria-hidden/>
                    {about.linkedinLabel}
                </Link>
            </div>
        </section>
    )
}

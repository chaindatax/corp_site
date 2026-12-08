import Link from 'next/link'
import {TfiLinkedin} from 'react-icons/tfi'
import type {Content} from '@/content/types'

interface Props {
    about: Content['about']
}

export default function About({about}: Props) {
    return (
        <section id={'about'} className={'my-24 w-full custom-content-default scroll-mt-24'}>
            <div className={'mx-5'}>
                <h2 className={'text-black mb-8'}>{about.title}</h2>
                <div className={'max-w-3xl text-lg leading-relaxed text-black space-y-2'}>
                    {about.text.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
                <ul className={'mt-16 grid grid-cols-1 md:grid-cols-3 gap-10'}>
                    {about.highlights.map((highlight) => (
                        <li key={highlight.title} className={'border-l-4 border-blue-500 pl-4'}>
                            <h4 className={'text-blue-500'}>{highlight.title}</h4>
                            <p className={'text-gray-600 leading-relaxed'}>{highlight.content}</p>
                        </li>
                    ))}
                </ul>
                <Link href={about.linkedinUrl} target={'_blank'} rel={'noopener noreferrer'}
                      aria-label={about.linkedinLabel} title={about.linkedinLabel}
                      className={'inline-flex mt-16 text-blue-600 hover:text-black transition-colors'}>
                    <TfiLinkedin className={'w-8 h-8'} aria-hidden/>
                </Link>
            </div>
        </section>
    )
}

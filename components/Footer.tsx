import Link from 'next/link'
import {AiFillGithub} from 'react-icons/ai'
import {TfiLinkedin} from 'react-icons/tfi'
import {BsMedium} from 'react-icons/bs'
import type {Content} from '@/content/types'

interface Props {
    footer: Content['footer']
}

export default function Footer({footer}: Props) {
    return (
        <footer className={'bg-black flex flex-row justify-center pt-20 pb-28 px-6 md:px-16'}>
            <div className={'custom-content-default w-full'}>
                <div className={'m-5 text-white'}>
                    <h2 className={'normal-case first-letter:capitalize md:text-right leading-loose tracking-wide'}>
                        {footer.tagline}
                    </h2>
                </div>

                {/* legal disclaimers */}
                <div className={'m-5 text-white md:pl-20'}>
                    {footer.legal.map((line) => (
                        <p key={line} className={'first-letter:normal-case'}>{line}</p>
                    ))}
                    <p>&copy; {new Date().getFullYear()} ChainDataX</p>
                </div>

                {/* external links */}
                <div className={'m-5 flex flex-row justify-center flex-wrap gap-20'}>
                    <Link href={'https://www.linkedin.com/company/chaindatax'} target={'_blank'} rel={'noopener noreferrer'}
                          aria-label={'LinkedIn'}><TfiLinkedin className={'text-white w-8 h-8'}/></Link>
                    <Link href={'https://medium.com/@chaindatax'} target={'_blank'} rel={'noopener noreferrer'}
                          aria-label={'Medium'}><BsMedium className={'text-white w-8 h-8'}/></Link>
                    <Link href={'https://github.com/chaindatax'} target={'_blank'} rel={'noopener noreferrer'}
                          aria-label={'GitHub'}><AiFillGithub className={'text-white w-8 h-8'}/></Link>
                </div>
            </div>
        </footer>
    )
}

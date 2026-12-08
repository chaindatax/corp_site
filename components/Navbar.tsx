'use client'

import Link from 'next/link'
import {AiOutlineClose, AiOutlineMenu} from 'react-icons/ai'
import {useEffect, useState} from 'react'
import ContactModal from '@/components/ContactModal'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import type {Content} from '@/content/types'
import type {Locale} from '@/lib/locales'

interface Props {
    lang: Locale
    nav: Content['nav']
    contact: Content['contact']
}

export default function Navbar({lang, nav, contact}: Props) {
    const [menuOpen, setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [modalOn, setModalOn] = useState(false)

    useEffect(() => {
        console.log('%cWelcome to ChainDataX', 'font-size: 20px; background-color:blue; color:white')
        console.log('%ccontact: contact (at) chaindatax (dot) com', 'font-size: 15px; background-color:blue; color:white')

        const onScroll = () => setScrolled(window.scrollY >= 90)
        onScroll()
        // When landing on an anchor (e.g. /fr#about), the browser may scroll before hydration.
        const frame = requestAnimationFrame(onScroll)
        window.addEventListener('scroll', onScroll)
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('scroll', onScroll)
        }
    }, [])

    const openContact = () => {
        setMenuOpen(false)
        setModalOn(true)
    }

    const textColor = scrolled ? 'text-black' : 'text-white'

    return (
        <div id={'navbar'}
             className={`fixed left-0 top-0 w-full z-10 ease-in duration-300 ${scrolled ? 'bg-white' : 'bg-transparent'}`}>
            <div className={`custom-content-default m-auto flex justify-between items-center p-4 ${textColor}`}>
                <Link href={`/${lang}`}>
                    <span className={'font-bold text-3xl md:text-4xl'}>ChainDataX <span className={'blink inline'}>_</span></span>
                </Link>
                <ul className={'hidden md:flex items-center'}>
                    {nav.links.map((link) => (
                        <li key={link.href} className={'p-4'}><Link href={link.href}>{link.label}</Link></li>
                    ))}
                    <li className={'p-4'}>
                        <button type={'button'} onClick={openContact}>{nav.contact}</button>
                    </li>
                    <li className={'p-4'}><LanguageSwitcher lang={lang} label={nav.languageSwitch}/></li>
                </ul>

                {modalOn && <ContactModal labels={contact} onClose={() => setModalOn(false)}/>}

                {/* mobile button */}
                <button type={'button'} onClick={() => setMenuOpen(!menuOpen)} className={'block md:hidden z-10'}
                        aria-label={menuOpen ? nav.closeMenu : nav.openMenu} aria-expanded={menuOpen}>
                    {menuOpen ? <AiOutlineClose size={20} className={'text-white'}/> : <AiOutlineMenu size={20}/>}
                </button>
                {/* mobile menu */}
                <div
                    className={`md:hidden absolute top-0 bottom-0 right-0 flex justify-center items-center w-full h-screen bg-black text-white text-center ease-in duration-300 ${menuOpen ? 'left-0' : '-left-full invisible'}`}>
                    <ul>
                        {nav.links.map((link) => (
                            <li key={link.href} onClick={() => setMenuOpen(false)}
                                className={'p-4 text-4xl hover:text-gray-500'}>
                                <Link href={link.href}>{link.label}</Link>
                            </li>
                        ))}
                        <li className={'p-4 text-4xl hover:text-gray-500'}>
                            <button type={'button'} onClick={openContact}>{nav.contact}</button>
                        </li>
                        <li className={'p-4 text-2xl flex justify-center'}>
                            <LanguageSwitcher lang={lang} label={nav.languageSwitch}/>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

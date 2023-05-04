import Link from "next/link";
import {AiOutlineClose, AiOutlineMenu} from "react-icons/ai";
import {useEffect, useState} from "react";
import ContactModal from "@/components/ContactModal";

export default function Navbar() {

    const [nav, setNav] = useState(false)
    const [color, setColor] = useState('transparent')
    const [textColor, setTextColor] = useState('white')

    const [modalOn, setModalOn] = useState(false)

    const handleModalOn = () => {
        setModalOn(!modalOn)
        handleNav()
        // console.log("change modal:", modalOn)
    }

    const handleNav = () => {
        setNav(!nav)
    }

    const navLinks = [
        {
            title: "home",
            link: "/"
        }, {
            title: "CTO",
            link: "/#cto"
        }, {
            title: "blockchain",
            link: "/#blockchain"
        }, {
            title: "AI",
            link: "/#ml"
        }, /*{
            title: "blog",
            link: "/"
        }, {
            title: "about",
            link: "/"
        },*/

    ]

    useEffect(() => {
        const changeColor = () => {
            if (window.scrollY >= 90) {
                setColor('white')
                setTextColor('black')
            } else {
                setColor('transparent')
                setTextColor('white')
            }
        }
        window.addEventListener('scroll', changeColor)
    }, []);

    return (
        <div id={'navbar'} style={{backgroundColor: `${color}`}}
             className={'fixed left-0 top-0 w-full z-10 ease-in duration-300'}>
            <div className={'custom-content-default m-auto flex justify-between items-center p-4 text-white'}>
                <Link href={'/'}>
                    <h1 style={{color: `${textColor}`}} className={'font-bold text-4xl'}>ChainDataX <p className={'blink inline'}>_</p></h1>
                </Link>
                <ul style={{color: `${textColor}`}} className={'hidden sm:flex'}>
                    {navLinks.map((elm, index) => {
                        return (
                            // eslint-disable-next-line react/jsx-key
                            <li key={index} className={'p-4 first-letter:capitalize'}><Link
                                href={elm.link}>{elm.title}</Link></li>
                        )
                    })}
                    <li className={'p-4 first-letter:capitalize'}>
                        <Link href={'/'} onClick={handleModalOn}>contact</Link></li>
                </ul>

                {modalOn && <ContactModal setVisible={setModalOn}/>}

                {/*mobile button*/}
                <div onClick={handleNav} className={'block sm:hidden z-10'}>
                    {nav ? <AiOutlineClose size={'20'} style={{color: 'white'}}/> :
                        <AiOutlineMenu size={'20'} style={{color: `${textColor}`}}/>
                    }
                </div>
                {/*mobile menu*/}
                <div
                    className={
                        nav ? 'sm:hidden absolute top-0 left-0 bottom-0 right-0 flex justify-center items-center w-full h-screen bg-black text-center ease-in duration-300'
                            : 'sm:hidden absolute top-0 -left-full bottom-0 right-0 flex justify-center items-center w-full h-screen bg-black text-center ease-in duration-300'
                    }>
                    <ul>
                        {navLinks.map((elm, index) => {
                            return (
                                // eslint-disable-next-line react/jsx-key
                                <li key={index} onClick={handleNav}
                                    className={'p-4 text-4xxl hover:text-gray-500 first-letter:capitalize'}>
                                    <Link href={elm.link}>{elm.title}</Link></li>
                            )
                        })}

                        <li onClick={handleModalOn}
                            className={'p-4 text-4xxl hover:text-gray-500 first-letter:capitalize'}><Link
                            href={'/'}>contact</Link></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
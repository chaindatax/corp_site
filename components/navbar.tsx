import Link from "next/link";
import {AiOutlineClose, AiOutlineMenu} from "react-icons/ai";
import {useEffect, useState} from "react";

export default function Navbar() {

    const [nav, setNav] = useState(false)
    const [color, setColor] = useState('transparent')
    const [textColor, setTextColor] = useState('white')


    const handleNav = () => {
        setNav(!nav)
    }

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
            <div className={'max-w-[1240px] m-auto flex justify-between items-center p-4 text-white'}>
                <Link href={'/'}>
                    <h1 style={{color: `${textColor}`}} className={'font-bold text-4xl'}>ChainDataX</h1>
                </Link>
                <ul style={{color: `${textColor}`}} className={'hidden sm:flex'}>
                    <li className={'p-4 '}><Link href={'/'}>home</Link></li>
                    <li className={'p-4 '}><Link href={'/#expertise'}>expertise</Link></li>
                    <li className={'p-4 '}><Link href={'/'}>case studies</Link></li>
                    <li className={'p-4 '}><Link href={'/'}>blog</Link></li>
                    <li className={'p-4 '}><Link href={'/'}>about</Link></li>
                    <li className={'p-4 '}><Link href={'/'}>contact</Link></li>
                </ul>
                {/*mobile button*/}
                <div onClick={handleNav} className={'block sm:hidden z-10'}>
                    {nav ? <AiOutlineClose size={'20'} style={{color: `${textColor}`}}/> :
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
                        <li onClick={handleNav} className={'p-4 text-4xxl hover:text-gray-500'}><Link
                            href={'/'}>home</Link></li>
                        <li onClick={handleNav} className={'p-4 text-4xxl hover:text-gray-500'}><Link
                            href={'/#expertise'}>expertise</Link>
                        </li>
                        <li onClick={handleNav} className={'p-4 text-4xxl hover:text-gray-500'}><Link href={'/'}>case
                            studies</Link></li>
                        <li onClick={handleNav} className={'p-4 text-4xxl hover:text-gray-500'}><Link
                            href={'/'}>blog</Link></li>
                        <li onClick={handleNav} className={'p-4 text-4xxl hover:text-gray-500'}><Link
                            href={'/'}>about</Link></li>
                        <li onClick={handleNav} className={'p-4 text-4xxl hover:text-gray-500'}><Link
                            href={'/'}>contact</Link></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
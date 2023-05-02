import {AiFillGithub} from "react-icons/ai";
import Link from "next/link";
import {TfiLinkedin} from "react-icons/tfi";
import {BsMedium} from "react-icons/bs";


export default function Footer() {
    return(
        <footer className={'h-auto bg-black flex flex-row justify-center pt-20 pb-28 px-16'}>

            <div>
                <div className={'m-5 text-white '}>
                    <div><h2 className={'normal-case first-letter:capitalize text-right leading-loose tracking-wide'}>
                        we are a software development company that helps business embrace emerging tech for growth
                    </h2></div>
                </div>

                {/*legal disclaimers*/}
                <div className={'m-5 text-white pl-20'}>
                    <p>Company id : 919 485 052 000 14</p>
                    <p>VAT id: FR14919485052</p>
                    <p>Rouen, France</p>
                    <p className={'first-letter:normal-case'}>contact@chaindatax.com</p>
                    <p>&copy; 2023 ChainDataX</p>
                </div>

                {/*external links*/}
                <div className={'m-5 flex flex-row justify-center flex-wrap space-x-20'}>
                    <Link href={'https://www.linkedin.com/company/chaindatax'} target={"_blank"}
                          aria-label={'linkedin'}><TfiLinkedin className={'text-white w-8 h-8'}/></Link>
                    <Link href={'https://medium.com/@chaindatax'} target={"_blank"} aria-label={'medium'}><BsMedium
                        className={'text-white w-8 h-8'}/></Link>
                    <Link href={'https://github.com/chaindatax'} target={"_blank"} aria-label={'github'}><AiFillGithub
                        className={'text-white w-8 h-8'}/></Link>
                </div>
            </div>
        </footer>
    )
}
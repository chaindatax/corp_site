import {useState} from "react";
import ContactModal from "@/components/ContactModal";

interface Props {
    heading: string,
    message: string
}

export default function Hero({heading, message}: Props) {

    const [modalOn, setModalOn] = useState(false)

    const handleModalOn = () => {
        setModalOn(!modalOn)
        // console.log("change modal:", modalOn)
    }

    return (
        <section id={'hero'} className={'relative'}>
            <video autoPlay loop muted playsInline controls={false}
                   className={'absolute top-0 right-0 bottom-0 z-1 inset-0 w-screen h-screen object-cover'}>
                <source src={'https://d1h0qth09443fp.cloudfront.net/public/Splash.mp4'}
                        type={'video/mp4'}/>
                Your browser does not support the video tag.
            </video>
            {/*<div className={'custom-img'}></div>*/}
            <div
                className={'flex items-center justify-center h-screen mb-24'}>
                {/*Overlay*/}
                <div className={'absolute top-0 left-0 right-0 bottom-0 bg-black/70 z-2 object-cover'}/>

                <div className={'p-5 text-white z-[2] '}>
                    <h1 className={'tracking-wider'}>{heading}</h1>
                    <p className={'tracking-wider'}>{message}</p>
                    <button className={'tracking-wider px-8 py-2 border hover:bg-gray-500 mt-5'} onClick={handleModalOn}>get in touch
                    </button>
                </div>
            </div>
            {modalOn && <ContactModal setVisible={setModalOn}/>}
        </section>
    )
}


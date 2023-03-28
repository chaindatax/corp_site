import ContactModal from "@/components/ContactModal";
import {useState} from "react";

interface Props {
    cta_message: string
}

export default function CTAButton({cta_message}: Props) {
    const [modalOn, setModalOn] = useState(false)

    const handleModalOn = () => {
        setModalOn(!modalOn)
        // console.log("change modal:", modalOn)
    }

    return (
        <div>
            <button
                className={'link--arrowed inline-flex py-2 px-4 rounded bg-blue-600 hover:bg-black text-white font-bold text-center md:w-60 justify-center items-center'}
                onClick={handleModalOn}
            >
                <div
                    className={'mx-3 first-letter:capitalize'}>
                    {cta_message}
                </div>
                {/*<AiOutlineArrowRight size={'1.5rem'}/>*/}

                {/* left arrow from https://heroicons.com/ */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path fillRule="evenodd"
                          d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z"
                          clipRule="evenodd"/>
                </svg>

            </button>
            {modalOn && <ContactModal setVisible={setModalOn}/>}
        </div>

    )
}
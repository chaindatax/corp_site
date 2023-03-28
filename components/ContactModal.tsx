import {useCallback, useEffect} from "react";

interface Props {
    setVisible: Function
}

export default function ContactModal({setVisible}: Props) {
    const KEY_NAME_ESC = 'Escape';
    const KEY_EVENT_TYPE = 'keyup';

    const handleModalOn = useCallback(() => {
        setVisible(false)
    }, [setVisible])

    const handleEscKey = useCallback((event: any) => {
        if (event.key === KEY_NAME_ESC) {
            handleModalOn();
        }
    }, [handleModalOn]);

    useEffect(() => {
        document.addEventListener(KEY_EVENT_TYPE, handleEscKey, false);

        return () => {
            document.removeEventListener(KEY_EVENT_TYPE, handleEscKey, false);
        };
    }, [handleEscKey]);

    return (
        <div className={'fixed inset-0 z-50 overflow-auto bg-gray-900 bg-opacity-90 flex justify-center items-center'}>
            <div className={'bg-black w-full max-w-lg p-6 rounded-lg relative'}>

                <h3 className={'text-white mx-5'}>Get in touch</h3>

                <form className={'max-w-md m-5'}>
                    {/*<div className={'grid grid-cols-2 gap-2'}>*/}
                    <input type={'text'} placeholder={'Name'}
                           className={'w-full border-b border-gray-500 bg-black text-gray-300'}/>
                    <input type={'email'} placeholder={'Email*'} required
                           className={'my-5 w-full border-b border-gray-500 bg-black text-gray-300'}/>
                    {/*</div>*/}
                    <input type={'text'} placeholder={'Subject*'} required
                           className={'border-b border-gray-500 bg-black w-full text-gray-300'}/>
                    <textarea cols={30} rows={10} placeholder={'Your Message here'}
                              className={'my-5 border-b border-gray-500 bg-black w-full text-gray-300 resize-none placeholder-gray-500 focus:placeholder-transparent'}>
                        </textarea>
                    <button type={'submit'}
                            className={'my-5 w-full text-gray-300 p-4 font-bold ' +
                                ' transition duration-600 ease-in-out ' +
                                ' bg-gray-900 hover:bg-blue-500 hover:text-white '}>Send message
                    </button>
                </form>

                <div className={'cursor-pointer absolute top-[20px] right-[20px]'} onClick={handleModalOn}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                         stroke="white" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </div>
            </div>

        </div>
    )
}
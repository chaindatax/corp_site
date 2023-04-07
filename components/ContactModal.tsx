import React, {useCallback, useEffect, useState} from "react";
import {RiMailSendLine} from "react-icons/ri";
import Link from "next/link";

interface Props {
    setVisible: Function
}

export default function ContactModal({setVisible}: Props) {
    const KEY_NAME_ESC = 'Escape';
    const KEY_EVENT_TYPE = 'keyup';
    const defaultMessage = "Hi, I would like to get in touch with you."
    const defaultSubject = "contact request"

    const [email, setEmail] = useState('')
    const [name, setName] = useState('')
    const [subject, setSubject] = useState('')
    const [message, setMessage] = useState('')

    const [result, setResult] = useState()

    const handleModalOn = useCallback(() => {
        setVisible(false)
    }, [setVisible])

    const handleEscKey = useCallback((event: any) => {
        if (event.key === KEY_NAME_ESC) {
            handleModalOn();
        }
    }, [handleModalOn]);


    const getDefaultSubject = () => {
        return name ? defaultSubject + " from " + name : defaultSubject
    }

    const getDefaultMessage = () => {
        return message ? message : defaultMessage
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault()
        const data = {
            name: name,
            email: email,
            subject: subject,
            message: message
        }

        await fetch("api/contact", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(data),
        }).then(async (res) => {
            setResult(await res.json())
            handleModalOn()
        })
    }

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

                <form className={'max-w-md m-5'}
                    // onSubmit={handleSubmit}
                >
                    <input type={'text'} placeholder={'Name'} name={'name'}
                           value={name}
                           onChange={(e) => setName(e.target.value)}
                           className={'w-full border-b border-gray-500 bg-black text-gray-300 '}/>
                    {/*                    <input type={'email'} name={'email'}
                           placeholder={'Email*'}
                           // required
                           value={email}
                           onChange={(e) => setEmail(e.target.value)}
                           className={'my-5 w-full border-b border-gray-500 bg-black text-gray-300'}/>*/}
                    {/*                    <input type={'text'} name={'subject'} placeholder={'Subject'}
                           // required
                           value={subject}
                           onChange={(e) => setSubject(e.target.value)}
                           className={'border-b border-gray-500 bg-black w-full text-gray-300'}/>*/}
                    <textarea cols={30} rows={10} placeholder={'Your message'} name={'message'}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              className={'my-5 border-b border-gray-500 bg-black w-full text-gray-300 resize-none placeholder-gray-500 focus:placeholder-transparent'}>
                        </textarea>
                    <div>

                        <Link
                            href={`mailto:contact@chaindatax.com?subject=${getDefaultSubject()}&body=${getDefaultMessage()}`}
                            target={'_blank'}
                            onClick={handleModalOn}>
                            <div
                                className={'flex flex-row items-center justify-center w-fit' +
                                    'my-5 text-gray-300 p-4 font-bold' +
                                    ' transition duration-600 ease-in-out ' +
                                    ' bg-gray-900 hover:bg-blue-500 hover:text-white'}>
                                <div className={'first-letter:capitalize'}>come back to me</div>
                                <div className={'ml-4'}><RiMailSendLine/></div>
                            </div>
                        </Link>

                    </div>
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
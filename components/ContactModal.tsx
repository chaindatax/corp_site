'use client'

import {useEffect, useState} from 'react'
import {RiMailSendLine} from 'react-icons/ri'
import type {ContactLabels} from '@/content/types'

const CONTACT_EMAIL = 'contact@chaindatax.com'

interface Props {
    labels: ContactLabels
    onClose: () => void
}

export default function ContactModal({labels, onClose}: Props) {
    const [name, setName] = useState('')
    const [message, setMessage] = useState('')

    useEffect(() => {
        const handleEscKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose()
        }
        document.addEventListener('keyup', handleEscKey)
        return () => document.removeEventListener('keyup', handleEscKey)
    }, [onClose])

    const subject = name ? `${labels.defaultSubject} ${labels.subjectFrom} ${name}` : labels.defaultSubject
    const body = message || labels.defaultMessage
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    return (
        <div role={'dialog'} aria-modal={'true'} aria-labelledby={'contact-title'}
             className={'fixed inset-0 z-50 overflow-auto bg-gray-900/90 flex justify-center items-center p-4'}>
            <div className={'bg-black w-full max-w-lg p-6 rounded-lg relative'}>
                <h3 id={'contact-title'} className={'text-white mx-5'}>{labels.title}</h3>

                <form className={'max-w-md m-5'} onSubmit={(e) => e.preventDefault()}>
                    <input type={'text'} placeholder={labels.namePlaceholder} name={'name'} aria-label={labels.namePlaceholder}
                           value={name}
                           onChange={(e) => setName(e.target.value)}
                           className={'w-full border-b border-gray-500 bg-black text-gray-300'}/>
                    <textarea rows={10} placeholder={labels.messagePlaceholder} name={'message'}
                              aria-label={labels.messagePlaceholder}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              className={'my-5 border-b border-gray-500 bg-black w-full text-gray-300 resize-none placeholder-gray-500 focus:placeholder-transparent'}/>
                    <a href={mailto} onClick={onClose}
                       className={'flex flex-row items-center justify-center w-fit my-5 text-gray-300 p-4 font-bold transition duration-500 ease-in-out bg-gray-900 hover:bg-blue-500 hover:text-white'}>
                        <span>{labels.submit}</span>
                        <RiMailSendLine className={'ml-4'} aria-hidden/>
                    </a>
                </form>

                <button type={'button'} aria-label={labels.close} onClick={onClose}
                        className={'absolute top-[20px] right-[20px]'}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                         stroke="white" className="w-6 h-6" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>
        </div>
    )
}

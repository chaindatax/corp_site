'use client'

import {motion} from 'framer-motion'
import Image from 'next/image'
import CTAButton from '@/components/CTAButton'
import type {ContactLabels, Pillar} from '@/content/types'

interface Props {
    pillar: Pillar
    contact: ContactLabels
}

export default function Section({pillar, contact}: Props) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{once: true}}
            transition={{duration: 1.2}}
            variants={{
                visible: {opacity: 1},
                hidden: {opacity: 0},
            }}
            className={'w-full flex justify-center'}
        >
            <section id={pillar.id} className={'my-24 w-full custom-content-default scroll-mt-20'}>
                {/* header */}
                <div className={`relative flex items-center h-[400px] px-4 md:pl-32 mb-24 ${pillar.image ? '' : 'bg-black'}`}>
                    {pillar.image && (
                        <Image src={pillar.image} alt={''} fill sizes={'(max-width: 1200px) 100vw, 1200px'}
                               className={'-z-10 object-cover md:object-center'}/>
                    )}
                    <div>
                        <h2 className={'text-white mb-4'}>{pillar.title}</h2>
                        <h3 className={'text-yellow-400 mb-8'}>{pillar.subtitle}</h3>
                    </div>
                </div>
                {/* content */}
                <div className={'mx-5'}>
                    <div className={'text-black mb-10'}>
                        <p>{pillar.intro}</p>
                        <div className={'my-4'}><CTAButton label={pillar.cta} contact={contact}/></div>
                    </div>
                    <div className={'grid grid-cols-1 md:grid-cols-2 gap-8 mt-20'}>
                        {pillar.items.map((item) => (
                            <div key={item.title}>
                                <h4 className={'text-blue-500'}>{item.title}</h4>
                                <p className={'text-gray-600'}>{item.content}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </motion.div>
    )
}

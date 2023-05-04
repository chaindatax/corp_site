import {motion} from 'framer-motion';
import CTAButton from "@/components/CTAButton";
import Image from "next/image";

interface Props {
    id: string,
    title: string,
    subtitle: string,
    bgImage: string,
    text_introduction: string,
    cta_message: string,
    content_details: { title: string, content: string }[]
}

export default function Section(props: Props) {

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            // viewport={{ once: true }}
            transition={{duration: 1.2}}
            variants={{
                visible: {opacity: 1},
                hidden: {opacity: 0}
            }}
        >
            <section id={props.id} className={'my-24 custom-content-default'}>
                {/*header*/}
                <div className={'relative flex items-center justify-left h-[400px] pl-4 md:pl-32 mb-24 '}>
                    <Image src={props.bgImage} alt={'header'} fill
                           className={'relative -z-10 h-full object-cover md:object-center'}/>
                    <div className={''}>
                        <h2 className={'text-white mb-4 '}>{props.title}</h2>
                        <h3 className={'text-yellow-400 mb-8'}>{props.subtitle}</h3>
                    </div>
                </div>
                {/*content*/}
                <div className={'mx-5 grid grid-cols-1 justify-items-center'}>
                    <div className={''}>
                        {/*introduction text*/}
                        <div className={'text-black text-justify mb-10'}>
                            <p>{props.text_introduction}</p>
                            <div className={'my-4'}><CTAButton cta_message={props.cta_message}/></div>
                        </div>
                        {/*section content*/}
                        <div className={'grid grid-cols-2 gap-8 mt-20'}>
                            {props.content_details.map((elm, index) => {
                                return (
                                    <div key={index} className={''}>
                                        <h4 className={'text-blue-500 '}>{elm.title}</h4>
                                        <p className={'text-gray-600'}>{elm.content}</p>
                                    </div>
                                )
                            })
                            }
                        </div>
                    </div>

                </div>
            </section>
        </motion.div>
    )
}
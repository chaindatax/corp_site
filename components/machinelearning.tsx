import CTAButton from "@/components/CTAButton";
import SectionHeader from "@/components/section_header";
import SectionContent from "@/components/section_content";

export default function MachineLearning() {

    const content_details =
        {
            content: [
                {
                    title: 'Machine Learning',
                    content: 'Applying our expertise in supervised, unsupervised, and reinforcement machine learning, we build smart systems that make best decisions with little to no human help.'
                }, {
                    title: 'Deep learning',
                    content: 'Utilizing the power of multi-layered neural networks, we architect AI business solutions that mimic — and even outperform — human intelligence.'
                }, {
                    title: 'Natural Language Processing',
                    content: 'We build real-time speech recognition and conversational AI software solutions that drive user experience way forward.'
                },
            ]
        }


    return (
        <section id={'ml'} className={'relative my-24'}>
            <SectionHeader title={'AI & Machine Learning'}
                           subtitle={'development and services'}
                           bgImage={'/ml_header.png'}/>
            <div className={'mx-5'}>
                <div className={'max-w-2xl text-black text-justify mb-24'}>
                    <p>From image analysis and human activity recognition to semantic search and manual task automation,
                        we provide AI consulting services and develop custom artificial intelligence solutions that give
                        you a competitive edge</p>
                    <div className={'my-4'}><CTAButton cta_message={'Talk to AI developers'}/></div>
                </div>
                {/*@ts-ignore*/}
                <SectionContent content_details={content_details}/>

            </div>
        </section>

    );
}
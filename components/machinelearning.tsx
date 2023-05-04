import Section from "@/components/Section";

export default function MachineLearning() {

    const id = 'ml'
    const title = 'AI & Machine Learning'
    const subtitle = 'development and services'
    const bgImage = '/ml_header.png'
    const text_introduction = 'We build AI-powered software solutions that help businesses automate their operations, optimize resource utilization, and boost performance.'
    const cta_message = 'Talk to AI expert'
    const content_details =[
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


    return (
        <Section
            id={id}
            title={title}
            subtitle={subtitle}
            bgImage={bgImage}
            text_introduction={text_introduction}
            cta_message={cta_message}
            content_details={content_details}
        />
    );
}
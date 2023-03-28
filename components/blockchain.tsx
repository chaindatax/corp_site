import CTAButton from "@/components/CTAButton";
import SectionHeader from "@/components/section_header";
import SectionContent from "@/components/section_content";

export default function Blockchain() {

    const content_details = {
        content:
            [
                {
                    title: 'Blockchain Consulting',
                    content: 'We will design a roadmap for implementing a blockchain solution, outlining the network design, selecting the optimal blockchain platform, and thinking out all the required features and integrations.'
                }, {
                title: 'Decentralized Apps',
                content: 'We will help you control critical workflows and capitalize on secure transactions with an enterprise-grade decentralized app that is tailored to your needs and smoothly fits into your corporate infrastructure.'
            }, {
                title: 'Private Blockchain Ecosystems',
                content: 'We will design and implement a secure, permission-based blockchain network inaccessible from the outside to support your transaction-heavy business.'
            }, {
                title: 'Smart Contracts',
                content: 'We will help you eliminate repetitive operational processes and optimize resource utilization via smart contracts that prevent unjustified changes and automatically execute the set obligations.'
            }, {
                title: 'Blockchain-Based Marketplaces',
                content: 'We build decentralized market platforms that enable secure, transparent, and traceable transactions, as well as allow their peers to collaborate effectively with no intermediaries.'
            }, {
                title: 'Asset Tokenization Platforms',
                content: 'We will develop software that turns any of your assets — from art to securities — into unique, unreplicable tokens, so you can handily create, manage, and exchange your assets.'
            },
            ]
    }


    return (
        <section id={'blockchain'} className={'relative mb-24'}>
            <SectionHeader title={'Tap in the business benefits of'}
                           subtitle={'Blockchain technology'}
                           bgImage={'/blockchain_header.png'}/>
            <div className={'mx-5'}>
                <div className={'max-w-2xl text-black text-justify mb-24'}>
                    <p>Enjoy maximum transparency and never-failing security of data and transactions with our
                        blockchain development services.</p>
                    <div className={'my-4'}><CTAButton cta_message={'get the benefits of blockchain'}/></div>
                </div>
                {/*@ts-ignore*/}
                <SectionContent content_details={content_details}/>
            </div>
        </section>

    );
}
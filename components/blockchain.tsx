import Section from "@/components/Section";

export default function Blockchain() {

    const id = 'blockchain';
    const title = 'Tap in the business benefits of';
    const subtitle = 'Blockchain technology';
    const bgImage = '/blockchain_header.png';
    const text_introduction = 'Blockchain is a distributed ledger technology that allows for secure transactions and smart contracts to be executed without a third party. We help businesses leverage blockchain to automate their operations, reduce costs, and increase transparency.';
    const cta_message = 'Talk to Blockchain expert';
    const content_details =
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
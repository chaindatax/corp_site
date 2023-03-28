import Image from "next/image";
import CTAButton from "@/components/CTAButton";

export default function CTO() {

    const cto = [
        {
            title: 'Project planning',
            content: 'Within our CTO as a Service cooperation, we’ll help you devise a business plan, a technical strategy, and a project roadmap, as well as design a solution architecture and set up tools and a team to realize your ideas'
        }, {
            title: 'Project audit and optimization',
            content: 'A virtual CTO will audit your tech stack, product architecture, and development processes to uncover bottlenecks halting your business growth. Then, we’ll devise an optimization plan and lead the improvements rollout'
        }, {
            title: 'Project scaling',
            content: 'If you want to branch out your business or integrate new technology, we can do that, too. The virtual CTO will devise a scaling strategy, design the necessary integrations, and advise techs providing for further scalability'
        }, {
            title: 'R&D',
            content: 'A virtual CTO will keep an eye on your research and development process, maintain and expand your current technology and compliance policies, and hunt for the best-fitting tech solutions'
        }, {
            title: 'technical due diligence',
            content: 'With CTO as a Service, you’ll win the next round of investments or land a fruitful partnership. We’ll analyze your product, architecture, tech stack, and workflows and draft a product evolution roadmap to keep stakeholders satisfied'
        }, {
            title: 'Technology evangelism',
            content: 'With CTO as a Service, you’ll win the next round of investments or land a fruitful partnership. We’ll analyze your product, architecture, tech stack, and workflows and draft a product evolution roadmap to keep stakeholders satisfied'
        },
    ]


    return (
        <section id={'cto'} className={'h-screen mx-auto '}>
            <div className={'relative items-left flex flex-col h-[600px] justify-center pl-44'}>
                <Image src={'/cto_header.png'} alt={'cto_header'} fill
                       className={'relative -z-10 h-full fill inset-0'}/>
                <h2 className={'text-white mb-4'}>CTO as a Service</h2>
                <h3 className={'text-yellow-400 '}>what we can help you with</h3>
                <div className={'flex flex-row items-center'}>
                    <div className={'max-w-xl p-4 m-5 text-white bg-white bg-opacity-10'}>
                        A CTO with experience guiding complex, innovative projects, we’ll apply our skills
                        to help you achieve technical excellence. <br/><br/>No matter the challenge, be it leading your
                        R&D
                        team, allocating resources and budget, or collaborating with stakeholders across the executive
                        board, we’ll make sure your business goals and the development process go hand in hand.
                    </div>
                    <div className={'mx-20'}><CTAButton cta_message={'book a CTO for hire'}/></div>
                </div>
            </div>
            <div className={'grid grid-cols-2 gap-8 m-5 mt-20'}>
                {cto.map((elm, index) => {
                    return (
                        <div key={index} className={''}>
                            <h3 className={'text-blue-500'}>{elm.title}</h3>
                            <div className={'text-gray-600 '}>{elm.content}</div>
                        </div>
                    )
                })
                }
            </div>
        </section>

    );
}
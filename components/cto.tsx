import CTAButton from "@/components/CTAButton";
import SectionHeader from "@/components/section_header";
import SectionContent from "@/components/section_content";

export default function CTO() {

    const content_details =
        {
            content: [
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
        }
        
    return (
        <section id={'cto'} className={'relative my-24'}>
            <SectionHeader title={'CTO as a Service'}
                           subtitle={'what we can help you with'}
                           bgImage={'/cto_header.png'}/>
            <div className={'mx-5'}>
                <div className={'max-w-2xl text-black text-justify mb-24'}>
                    <p>A CTO with experience guiding complex, innovative projects, we’ll apply our skills
                        to help you achieve technical excellence. <br/><br/>No matter the challenge, be it leading your
                        R&D team, allocating resources and budget, or collaborating with stakeholders across the
                        executive
                        board, we’ll make sure your business goals and the development process go hand in hand.</p>
                    <div className={'my-4'}><CTAButton cta_message={'book a CTO for hire'}/></div>
                </div>
                {/*@ts-ignore*/}
                <SectionContent content_details={content_details}/>

            </div>
        </section>

    );
}
import {notFound} from 'next/navigation'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import About from '@/components/About'
import Footer from '@/components/Footer'
import {getContent, isLocale} from '@/lib/i18n'

export default async function Home({params}: PageProps<'/[lang]'>) {
    const {lang} = await params
    if (!isLocale(lang)) notFound()
    const content = getContent(lang)

    return (
        <>
            <Hero hero={content.hero} contact={content.contact}/>
            <div className={'grid grid-cols-1 justify-items-center'}>
                {content.pillars.map((pillar) => (
                    <Section key={pillar.id} pillar={pillar} contact={content.contact}/>
                ))}
                <About about={content.about}/>
            </div>
            <Footer footer={content.footer}/>
        </>
    )
}

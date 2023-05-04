import Head from 'next/head'
import {Inter} from 'next/font/google'
import Hero from "@/components/Hero";
import Cto from "@/components/Cto";
import Blockchain from "@/components/blockchain";
import MachineLearning from "@/components/machinelearning";
import Section from "@/components/Section";
import Footer from "@/components/Footer";

const inter = Inter({subsets: ['latin']})

export default function Home() {

    return (
        <div>
            <Head>
                <title>ChainDataX | your trusted technology partner</title>
                <meta
                    name="description"
                    content="A software development company to help business embrace emerging tech for growth"
                    key="desc"
                />
                <meta
                    property="og:title"
                    content="ChainDataX"
                />
                <meta
                    property="og:description"
                    content="Your trusted technology partner"
                />
                {/*todo add image / logo*/}
                <meta
                    property="og:image"
                    content="https://chaindatax.com/images/chaindatax.png"
                />
                <meta name="viewport" content="width=device-width, initial-scale=1"/>
                <link rel="icon" href="/favicon.ico"/>
            </Head>

            {/*<Header/>*/}
            <Hero heading={'your trusted technology partner'}
                  message={'delivering custom solutions for sustainable growth'}/>
            <div className={'grid grid-cols-1 justify-items-center'}>
                <Cto/>
                <Blockchain/>
                <MachineLearning/>
                {/*<Expertise/>*/}
                {/*<CaseStudies/>*/}
                {/*<Realization/>*/}
                {/*<ContactCTA/>*/}
                {/*<IdeaRequest/>*/}
            </div>
            <Footer/>
        </div>
    )
}

import Head from 'next/head'
import {Inter} from 'next/font/google'
import Hero from "@/components/Hero";
import Cto from "@/components/Cto";
import Blockchain from "@/components/Blockchain";
import Machinelearning from "@/components/Machinelearning";
import Footer from "@/components/Footer";

const inter = Inter({subsets: ['latin']})

export default function Home() {

    return (
        <div>
            <Head>
                <title>ChainDataX | Technology Partner, Blockchain, Machine Learning</title>
                <meta
                    name="description"
                    content="Technology partner for Blockchain and Machine Learning"
                    key="desc"
                />
                <meta
                    property="og:title"
                    content="ChainDataX | Technology Partner, Blockchain, Machine Learning"
                />
                <meta
                    property="og:description"
                    content="Technology partner for Blockchain and Machine Learning"
                />
                {/*todo add image / logo*/}
                {/*<meta
                    property="og:image"
                    content="https://chaindatax.com/images/chaindatax.png"
                />*/}
                <meta name="viewport" content="width=device-width, initial-scale=1"/>
                <link rel="icon" href="/favicon.ico"/>
            </Head>

            {/*<Header/>*/}
            <Hero heading={'your trusted technology partner'}
                  message={'delivering custom solutions for sustainable growth'}/>
            <div className={'grid grid-cols-1 justify-items-center'}>
                <Cto/>
                <Blockchain/>
                <Machinelearning/>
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

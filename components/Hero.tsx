interface Props {
    heading: string,
    message: string
}

export default function Hero({heading, message}: Props) {
    return (
        <div id={'hero'}>
            {/*<div className={'custom-img'}></div>*/}
            <div
                className={'flex items-center justify-center h-screen mb-12 bg-fixed bg-center bg-cover custom-img'}>
                {/*Overlay*/}
                <div className={'absolute top-0 left-0 right-0 bottom-0 bg-black/70 z-[2]'}/>
                <div className={'p-5 text-white z-[2] mt-[-10rem]'}>
                    <h1 className={'text-5xl font-bold capitalize'}>{heading}</h1>
                    <p className={'py-5 text-xl first-letter:capitalize'}>{message}</p>
                    <button className={'px-8 py-2 border'}>get in touch</button>
                </div>
            </div>
        </div>
    )
}


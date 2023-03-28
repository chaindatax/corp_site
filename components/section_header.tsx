import Image from "next/image";


interface Props {
    title: string,
    subtitle: string,
    bgImage: string
}

export default function SectionHeader({title, subtitle, bgImage}: Props) {
    return (
        <div className={'relative flex items-center justify-left h-[400px] pl-4 md:pl-32 mb-24 '}>
            <Image src={bgImage} alt={'header'} fill
                   className={'relative -z-10 h-full object-cover md:object-center'}/>
            <div className={''}>
                <h2 className={'text-white mb-4 '}>{title}</h2>
                <h3 className={'text-yellow-400 mb-8'}>{subtitle}</h3>
            </div>
        </div>
    )
}
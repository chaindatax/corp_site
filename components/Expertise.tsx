import {useState} from "react";

export default function Expertise() {

    const expertises = [
        {
            title: "blockchain",
            content: "we help shape your idea into a viable product, leveraging +8 years of expertise in the field"
        },
        {
            title: "machine learning",
            content: "we deliver technology services by applying complex statistical methods and ML algorithms to build end-to-end Machine Learning solutions"
        },
        {
            title: "management",
            content: "lorem ipsum"
        },
        {
            title: "finance",
            content: "lorem ipsum"
        }
    ]

    const [current, setCurrent] = useState(0)
    const setNext = () => {
        setCurrent(current === expertises.length - 1 ? 0 : current + 1)
    }
    const setPrev = () => {
        setCurrent(current === 0 ? expertises.length - 1 : current - 1)
    }

    /*return (
        <div id={'expertise'}
             className={'flex flex-col items-center h-screen mx-auto max-w-[1000px]'}>
            <h1 className={'text-2xl font-bold text-center p-4 capitalize'}>core technology consulting
                services</h1>

            <div className='relative flex justify-center p-4'>
                {expertises.map((exp, index) => {
                    return (
                        <div key={index}
                             className={(index === current ? 'items-center ease-in duration-100' : 'opacity-0')}
                        >
                            <FaArrowAltCircleLeft onClick={setPrev} size={30}
                                                  className={'absolute top-[50%] cursor-pointer left-[-30px] select-none z-[2]'}/>
                            {index === current && (
                                <div>
                                    <div className={'capitalize m-5'}>{exp.title}</div>
                                    <div className={'first-letter:capitalize '}>{exp.content}</div>
                                </div>
                            )}
                            <FaArrowAltCircleRight onClick={setNext} size={30}
                                                   className={'absolute top-[50%] cursor-pointer right-[-30px] select-none z-[2]'}/>
                        </div>
                    )
                })
                }
            </div>
        </div>
    )*/

    return (
        <div id={'expertise'}
             className={'flex flex-col items-center h-screen mx-auto max-w-[1000px]'}>


        </div>
    )
}
import {useState} from "react";

export default function Expertise() {

    const expertises = [
        {
            title: "blockchain & crypto",
            content: "we help shape your idea into a viable product, leveraging +8 years of expertise in the field."
        },
        {
            title: "machine learning",
            content: "we deliver technology services by applying complex statistical methods and ML algorithms to build end-to-end Machine Learning solutions."
        },
        {
            title: "CTO as a service",
            content: "No matter the challenge — be it leading your R&D team, allocating resources and budget, or collaborating with stakeholders across the executive board — we’ll make sure your business goals and the development process go hand in hand."
        },
        /*{
            title: "finance",
            content: "lorem ipsum"
        }*/
    ]

    const [current, setCurrent] = useState(0)
    const setNext = () => {
        setCurrent(current === expertises.length - 1 ? 0 : current + 1)
    }
    const setPrev = () => {
        setCurrent(current === 0 ? expertises.length - 1 : current - 1)
    }

    return (
        <div id={'expertise'}
             className={'flex flex-col items-center h-screen mx-auto max-w-[1000px]'}>
            <h1 className={'text-center p-4'}>
                core technology consulting services
            </h1>
            <div className={''}>
                {
                    expertises.map((elm, index) => {
                        return (
                            <div key={index} className={'flex flex-col m-5 border-2 shadow'}>
                                <h2 className={'basis-1/3'}>{elm.title}</h2>
                                <div className={'basis-2/3 hover:bg-amber-50 cursor-pointer'}>{elm.content}</div>
                            </div>
                        )
                    })
                }
            </div>
            {/*
            <div id={'slides'}
                 className='container bg-white rounded-xl shadow-md relative flex justify-center mx-auto p-4 w-full max-w-xs sd:max-w-sm'>
                <FaArrowAltCircleLeft onClick={setPrev} size={30}
                                      className={'absolute top-[50%] cursor-pointer left-[-30px] select-none z-[2]'}/>
                {expertises.map((exp, index) => {
                    return (
                        <div key={index}
                             className={(index === current ? 'ease-in duration-300' : 'opacity-0')}>
                            {index === current && (
                                <div className={'flex flex-wrap flex-col'}>
                                    <div className={'capitalize m-5'}>{exp.title}</div>
                                    <div className={'first-letter:capitalize'}>{exp.content}</div>
                                </div>
                            )}

                        </div>
                    )
                })
                }
                <FaArrowAltCircleRight onClick={setNext} size={30}
                                       className={'absolute top-[50%] cursor-pointer right-[-30px] select-none z-[2]'}/>
            </div>
*/}
        </div>
    )

    /*    return (
            <div id={'expertise'}
                 className={'flex flex-col items-center h-screen mx-auto max-w-[1000px]'}>


            </div>
        )*/
}
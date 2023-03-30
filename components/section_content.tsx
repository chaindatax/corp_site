interface Props {
    items: { title: string, content: string }
}

// @ts-ignore
export default function SectionContent({content_details}: { content: [{ title: string, content: string }] }) {
    // console.log(content_details)
    
    return (
        <div className={'grid grid-cols-2 gap-8 mt-20'}>
            {/*@ts-ignore*/}
            {content_details.content.map((elm, index) => {
                return (
                    <div key={index} className={''}>
                        <h4 className={'text-blue-500'}>{elm.title}</h4>
                        <p className={'text-gray-600 '}>{elm.content}</p>
                    </div>
                )
            })
            }
        </div>
    )
}
interface PageHeadingProps{
    className?:string,
    text?:string
}

export function PageHeading(props:PageHeadingProps){
    return(
        <div className="flex text-center">
{props.text}
        </div>
    )
}
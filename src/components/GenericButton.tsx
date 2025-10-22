interface GenericbuttonProps{
    bgColor?:string,
    textColor?:string,
    text?:string,
    className:string,
    onClick:()=>void
}

export function GenericButton(props:GenericbuttonProps){
    return(
        <>
        <button
        className={`${props.className} rounded-2xl hover:scale-[1.09] duration-200 ease-in border-2 border-solid`} onClick={props.onClick} 
        >
            {props.text}
        </button>
        
        </>
    )
}
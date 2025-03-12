import Link from "next/link";

export type ButtonProps = {
    urlString?: string;
    btnLabel: string;
    isBtnLink?: boolean;
    onActionBtnClick?: () => void;
};


export default function ButtonComponent({
    urlString = '',
    btnLabel = '',
    isBtnLink = true,
    onActionBtnClick
}: ButtonProps){

    return(
       <>
        {isBtnLink ? (
            <Link className="custom-btn hover-btn" href={urlString}>{btnLabel}</Link>
            ) : (
             <button onClick={onActionBtnClick} className="custom-btn" >{btnLabel}</button>   
            )}
       </>
    )
}
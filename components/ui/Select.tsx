import { Label } from "@radix-ui/react-label";

export const Select = ( props: any ) =>
{
    const { label, htmlFor, children, labelClass } = props;
    return <div>
        <Label className={ labelClass } htmlFor={ htmlFor } style={ {} } >
            { label }
        </Label>
        <select id={ htmlFor } className=" text-[#333] dark:text-[#eee] rounded-[4px] text-[0.9rem] block appearance-none w-full p-[10px] pr-[30px]">
            { children }
        </select>
    </div>
}
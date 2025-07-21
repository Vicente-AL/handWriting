import { Label } from "@radix-ui/react-label"

export const Input = ( props: any ) =>
{
    const { containerClass, htmlFor, label, type, option } = props;
    return <div className={ containerClass }>
        <Label className="block mb-[3px]" htmlFor={ htmlFor }
        >{ label }
        </Label>
        <input { ...option } type={ type } id={ htmlFor } className="rounded-[4px] bg-transparent block w-full p-[10px] box-border " />
    </div>
}
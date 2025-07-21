import { Label } from "@radix-ui/react-label"

export const CheckBox = ( props: any ) =>
{
    const { label, ariaLabel, htmlFor, checked, status } = props
    return <div>
        <Label htmlFor={ htmlFor }
        >{ label }
            <span aria-label={ ariaLabel } className="status"
            >{ status ? "on" : "off" }</span>
        </Label>
        <Label className="switch-toggle relative mt-[6px] cursor-pointer w-[50px] h-[25px] rounded-[25px] flex items-center ">
            <input
                aria-checked="true"
                checked={ checked }
                aria-label={ ariaLabel }
                id={ htmlFor }
                type="checkbox"
                className="relative z-[-1] peer"
            />
            <div className="absolute rounded-[50%] bg-[#9994] transition-all ease-in-out duration-100 w-[16px] left-[5px] h-[16px] peer-checked:left-[28px] peer-checked:bg-[#999f]"></div>
        </Label>
    </div>
}
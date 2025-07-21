export const Fieldset = ( props: any ) =>
{
    const { children, legend, contentClass } = props;
    return <fieldset className="px-[20px] py-[17px]  mt-[16px] w-full rounded-[5px]">
        <legend>{ legend }</legend>

        <div className={ contentClass }>
            { children }
        </div>
    </fieldset>
}
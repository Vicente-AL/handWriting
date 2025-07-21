export const SelectOption = ( props: any ) =>
{
    const { selected, style, value, label } = props;
    return <option
        selected={ selected }
        style={ style }
        value={ value }
    >{ label }
    </option>
}

interface LabelProps {
    text: string;
}

const Label = ({text}: LabelProps) => {
    return(
        <div className="inline-block rounded-full bg-blue-100 text-blue-600 px-3 py-2 text-sm font-medium mb-3">
            {text}
        </div>
    )
}

export default Label;
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

interface ToogleButtonProps {
    isOpen: boolean
}

const ToogleButton = ({ isOpen }: ToogleButtonProps) => {
    return (
        <span className={`text-2xl bg-[#DBEAFE] rounded-full w-8 h-8 text-center transition-transform duration-200 hover:cursor-pointer ${isOpen ? "rotate-180 text-blue-600" : "text-gray-400"
            }`}>
            <KeyboardArrowDownIcon/>
        </span>
    )
}

export default ToogleButton;
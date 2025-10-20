// import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

interface ButtonProps {
    label: string;
    icon?: React.ReactNode
    onClick: () => void;
}

const Button = ({label, icon, onClick}: ButtonProps) => {
    return (
        <button className="text-blue-700 text-center px-8 py-3 rounded-lg font-medium border-2 border-blue-700 hover:bg-blue-700 hover:text-white hover:cursor-pointer transition-colors" onClick={() => onClick()}>
            {icon} <span>{label}</span>
        </button>
    )
}

export default Button;
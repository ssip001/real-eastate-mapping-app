interface SocialButtonProps {
    icon: React.ReactNode;
}

const SocialButton = ({ icon } : SocialButtonProps) => {
    return (
        <div className="w-[38px] h-[38px] rounded-full bg-[#1F2937] flex items-center justify-center hover:bg-gray-600 transition-colors cursor-pointer">
            <span className="text-white text-[18px]">{icon}</span>
        </div>
    )
}

export default SocialButton;
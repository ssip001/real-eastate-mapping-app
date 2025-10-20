import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

export default function CTASection() {
    return (
         <section
            className="flex flex-col items-center justify-center w-full min-h-[400px] sm:min-h-[500px] lg:aspect-[160/72] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-blue-900 to-blue-800 relative"
            style={{
                backgroundImage: `url('/assets/img/CTA Section.png')`,
                backgroundPosition: 'center',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                
            }}
        >
            <div className="flex flex-col items-center justify-center mx-auto max-w-4xl text-center">
                <div className="flex inline-flex gap-2 text-sm sm:text-base py-2 px-3 sm:px-4 mb-6 sm:mb-8 bg-white/10 border border-gray-400 rounded-full">
                    <TrendingUpIcon className="text-[#5EEAD4]" />
                    <span> Japan&apos;s Premier REIT Data Platform</span>
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">EXPLORE JAPAN&apos;S REIT MARKET</h3>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#5EEAD4] mb-4 sm:mb-6">TODAY</h3>
                <p className="text-base sm:text-lg lg:text-xl text-blue-200 mb-6 sm:mb-8 max-w-3xl">
                    Join thousands of investors who rely on our platform for data-driven investment decisions in Japan&apos;s real estate market
                </p>
                <button className="bg-[#14B8A6] text-white px-6 sm:px-8 py-3 sm:py-4 mb-16 sm:mb-24 lg:mb-32 rounded-lg text-base sm:text-lg font-semibold border-2 border-[#14B8A6] hover:text-[#14B8A6] hover:bg-blue-900 hover:cursor-pointer transition-colors flex items-center gap-2">
                    <TrendingUpIcon />  Start Now - 100% Free
                </button>
                <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 text-sm sm:text-base">
                    <p className="flex items-center gap-2"> <span className="text-[#14B8A6]"> <TaskAltIcon fontSize="small" /> </span> No credit card required</p>
                    <p className="flex items-center gap-2"> <span className="text-[#14B8A6]"> <TaskAltIcon fontSize="small" /> </span> Unlimited access</p>
                    <p className="flex items-center gap-2"> <span className="text-[#14B8A6]"> <TaskAltIcon fontSize="small" /> </span> Daily updates</p>
                </div>
            </div>
        </section>
    )
}
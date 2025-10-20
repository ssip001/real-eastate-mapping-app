import { SiAdguard } from "react-icons/si";

export default function NewsletterSection() {
    return (
        <section className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-[#111827]">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 xl:gap-32 mx-auto text-center max-w-7xl">
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 lg:mb-6">Stay updated with REITData</h3>
                    <p className="text-[#4B5563] mb-6 lg:mb-8 text-base sm:text-lg max-w-md lg:max-w-none lg:pr-16 xl:pr-20">
                        Subscribe to our newsletter for the latest REIT news, market trends, and platform updates.
                    </p>
                </div>
                <div className="flex flex-col w-full max-w-md lg:max-w-none">
                    <div className="flex flex-col sm:flex-row gap-4 w-full">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm sm:text-base"
                        />
                        <button className="px-6 sm:px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm sm:text-base whitespace-nowrap">
                            Subscribe
                        </button>
                    </div>

                    <p className="flex items-center justify-center lg:justify-start gap-1 text-xs sm:text-sm text-gray-400 mt-4">
                        <SiAdguard className="flex-shrink-0" /> 
                        <span>We respect your privacy. Unsubscribe at any time.</span>
                    </p>
                </div>
            </div>
        </section>
    )
}
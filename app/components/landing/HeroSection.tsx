"use client"

import Image from "next/image";
import HeroSectionMapImg from "@/public/assets/img/hero_map_background.png"
import LanguageIcon from '@mui/icons-material/Language';
import MapIcon from '@mui/icons-material/Map';


export default function HeroSection() {

    return (
        <section className="w-full">
            <div className="mx-auto h-full">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">

                    {/* Left side - Hero content */}
                    <div className="text-white p-8 sm:p-12 lg:p-16 bg-blue-900 flex-1 min-h-screen lg:min-h-screen flex flex-col justify-center gap-6 sm:gap-8">

                        <div className="text-base py-1 px-3 bg-white/10 border border-gray-400 rounded-full inline-flex items-center gap-2 max-w-max">
                            <LanguageIcon className="text-[#5EEAD4]" />
                            <span> Japan&apos;s Premier REIT Data Platform</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-xl">
                            Unlock REIT <span className="text-[#5EEAD4]">investment</span> intelligence
                        </h1>

                        <p className="max-w-md text-sm sm:text-base leading-relaxed">
                            Comprehensive data visualization and analysis tools for Japan&apos;s real estate investment market. Make smarter decisions with actionable insights.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-4">
                            <button className="bg-[#14B8A6] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-lg font-semibold border-2 border-[#14B8A6] hover:bg-blue-900 hover:cursor-pointer transition-colors">
                                Create an account for free
                            </button>
                            <button className="flex items-center gap-1 justify-center bg-white/10 text-white px-6 sm:px-8 py-3 rounded-lg font-medium border border-white hover:bg-blue-800 transition-colors">
                                <MapIcon /> <span>Explore Map</span>
                            </button>
                        </div>

                        {/* Key metrics */}
                        <div className="flex flex-col sm:flex-row w-full justify-center gap-4 mt-10">
                            <div className="flex-1 bg-white/10 rounded-xl p-4 sm:p-6 text-center border border-white/20">
                                <div className="text-2xl font-bold text-center sm:text-start">64</div>
                                <div className="text-white text-center sm:text-start text-sm">REITs tracked</div>
                            </div>
                            <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 text-center border border-white/20">
                                <div className="text-2xl font-bold text-center sm:text-start">4K+</div>
                                <div className="text-white text-center sm:text-start text-sm">Properties</div>
                            </div>
                            <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 text-center border border-white/20">
                                <div className="text-2xl font-bold text-center sm:text-start">3.8%</div>
                                <div className="text-white text-center sm:text-start text-sm">Avg. Yield</div>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Interactive Map */}
                    <div className="hidden lg:block bg-white flex-1 relative h-screen px-16">
                        <Image
                            src={HeroSectionMapImg}
                            alt="Hero Section Map"
                            fill
                            className="object-cover opacity-100 pointer-events-none"
                        />
                    </div>
                </div>
            </div>
        </section>

    )
}
"use client"

import Button from "../basic/Button";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import REITCard from "../basic/REITCard";
import { reitMockupData } from "@/lib/reit-mockup-data";

export default function REITSection() {
    // Use the first 3 REITs from the new mockup data
    const REITs = reitMockupData.slice(0, 3).map(reit => ({
        id: reit.jrnId.toString(),
        type: reit.type,
        tseId: reit.tseId,
        object: reit.reitName,
        company: reit.reitName,
        marketCap: reit.marketCap,
        location: 'Tokyo, Japan',
        priceJPY: reit.marketCap,
        date: reit.ipoDate,
        yield: reit.dividendYield,
        capRate: reit.noiYield,
        occupancy: reit.occupancy
    }));

    const redirectToAssets = () => {
        window.location.href = '/reit-overview';
    }

    return (
        <section className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gray-50">
            <div className="mx-auto max-w-7xl">
                <div className="text-left mb-8 sm:mb-10 lg:mb-12">
                    <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-[#111827]">EXPLORE REITS</h3>
                    <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl">
                        Dive into various property types and investment opportunities across Japan&apos;s REIT market.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-10 lg:mb-12 items-stretch">
                    {REITs.map((r, index) => (
                        <div key={index} className="flex flex-col h-full">
                            <REITCard
                                id={r.id}
                                type={r.type}
                                tseId={r.tseId}
                                marketCap={r.marketCap}
                                object={r.object}
                                company={r.company}
                                priceJPY={r.priceJPY}
                                location={r.location}
                                date={r.date}
                                cap_rate={r.capRate}
                                occupancy={r.occupancy}
                                txYield={r.yield}
                            />
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Button label="View All Assets Classes" icon={<KeyboardArrowRightIcon />} onClick={() => redirectToAssets()} />
                </div>
            </div>
        </section>
    )
}
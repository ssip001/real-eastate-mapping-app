"use client"

// import { Lateef } from "next/font/google";
import Button from "../basic/Button";
// import LatestTransactionCard from "../basic/REITCard";
import Label from "../basic/Label";
// import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TransactionCard from "../basic/TransactionCard";
// import { TransactionObject } from "@/lib/types";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { latestTransactions } from "@/lib/transactions";


export default function TransactionSection() {
    // Use the first 5 transactions from the mockup data
    const displayTransactions = latestTransactions.slice(0, 3);

    const redirectToAllTransactions = () => {
        window.location.href = '/transactions';
    }

    return (
        <section className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-white">
            <div className="flex flex-col gap-12 sm:gap-16 mx-auto max-w-7xl">
                <div className="flex flex-col items-start justify-between mb-8 sm:mb-10 lg:mb-12">
                    <Label text="MARKET UPDATES" />
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-4">LATEST TRANSACTIONS</h3>
                    <p className="text-base sm:text-lg lg:text-xl text-gray-600">
                        Stay updated with the most recent REIT transactions in Japan&apos;s dynamic real estate market
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
                    {displayTransactions.map((t, index) => (
                        <div key={index} className="flex flex-col h-full">
                            <TransactionCard
                                type={t.type}
                                imgUrl={t.imgUrl}
                                desc={t.desc}
                                object={t.object}
                                date={t.date}
                                doesLike={t.doesLike}
                                href={`/transactions/${t.id}`}
                            />
                        </div>
                    ))}
                </div>
                <div className="flex justify-center items-center justify-between">
                    <Button label="View All Transactions" icon={<KeyboardArrowRightIcon />} onClick={() => redirectToAllTransactions()} />
                </div>
            </div>
        </section>
    )
}
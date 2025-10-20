"use client"

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import Link from "next/link";
import Image from "next/image";
import BusinessIcon from '@mui/icons-material/Business';
import { CiCalendar } from "react-icons/ci";
import { FaDollarSign } from "react-icons/fa";
import LocationCityIcon from '@mui/icons-material/LocationCity';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useParams } from 'next/navigation';
import { getTransactionDetail } from '@/lib/transaction-mockup-data';
import TransactionMapComponent from '@/app/components/map/TransactionMapComponent';

export default function TransactionDetailPage() {
    const params = useParams();
    const id = params.id as string;
    
    // Get transaction data based on ID
    const transactionData = getTransactionDetail(id);
    
    if (!transactionData) {
        return (
            <>
                <Header isAuthenticated={true} activateTab="Transactions" />
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-4">Transaction Not Found</h1>
                        <p className="text-[#6B7280] mb-6">The requested transaction could not be found.</p>
                        <Link href="/transactions" className="text-blue-600 hover:text-blue-800">
                            Back to Transactions
                        </Link>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    const boardTexts = [
        { label: "Transaction Date", value: transactionData.transactionDate },
        { label: "Prefecture", value: transactionData.prefecture },
        { label: "Transaction Value", value: transactionData.transactionValue },
        { label: "Value per Tsubo", value: transactionData.valuePerTsubo },
        { label: "Appraisal NOI Yield", value: transactionData.appraisalNOIYield },
    ]

    const infoItemsData = [
        { label: "Property Name", value: transactionData.propertyName },
        { label: "Type", value: transactionData.type },
        { label: "Year Built", value: transactionData.yearBuilt },
        { label: "Floors", value: transactionData.floors },
        { label: "Land Area", value: transactionData.landArea },
        { label: "GBA", value: transactionData.gba },
        { label: "NRA", value: transactionData.nra },
        { label: "Units", value: transactionData.units },
        { label: "Occupancy", value: transactionData.occupancy }
    ];

    const summaryItemsData = [
        {
            label: "REIT Name", value: transactionData.reitName, icon: <BusinessIcon fontSize="inherit" className="text-blue-600" />
        },
        {
            label: "Year Acquired", value: transactionData.yearAcquired, icon: <CiCalendar style={{ fontSize: '1em' }} className="text-blue-600" />
        },
        { 
            label: "Acquisition Value", 
            value: transactionData.acquisitionValue, 
            icon: <FaDollarSign className="text-blue-600" />,
            subItem: { label: "Value per NRA", value: transactionData.valuePerNRA, icon: <LocationCityIcon fontSize="inherit" className="text-blue-600" /> }
        },
        { label: "NOI Yield", value: transactionData.noiYield, icon: <FaDollarSign className="text-blue-600" /> },
        { label: "NOI at Acquisition", value: transactionData.noiAtAcquisition, icon: <FaDollarSign className="text-blue-600" /> },
        { 
            label: "Latest Appraisal Value", 
            value: transactionData.latestAppraisalValue, 
            icon: <FaDollarSign className="text-blue-600" />,
            subItem: { label: "Appraisal Value per NRA", value: transactionData.appraisalValuePerNRA, icon: <LocationCityIcon fontSize="inherit" className="text-blue-600" /> }
        },
        { label: "Appraisal Date", value: transactionData.appraisalDate, icon: <AccessTimeIcon fontSize="inherit" className="text-blue-600" /> },
        { label: "LTM NOI", value: transactionData.ltmNOI, icon: <FaDollarSign className="text-blue-600" /> }
    ];

    return (
        <>
            <Header isAuthenticated={true} activateTab="Transactions" />
            <section className="w-full bg-white">
                <div className="flex flex-col gap-6 justify-center mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 py-6">
                    <Link href="/transactions" className="text-[#1D4ED8] hover:text-[#1D4ED9] text-[14px] flex items-center gap-1">
                        <KeyboardBackspaceIcon /> Back to Transactions
                    </Link>

                    <div className="flex flex-col gap-6 sm:gap-8">
                        {/* Hero Section with News Article */}
                        <div
                            className="relative rounded-xl border border-gray-200 shadow-sm min-h-[400px] sm:min-h-[500px] lg:h-96 bg-cover bg-center text-white p-4 sm:p-6 flex flex-col justify-end overflow-hidden"
                            style={{ backgroundImage: `url('${transactionData.imgUrl}')` }}
                        >
                            {/* Gradient overlay for better text visibility */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                            
                            {/* Tags */}
                            <div className="absolute top-4 sm:top-6 left-4 sm:left-6 flex flex-wrap gap-2 z-10">
                                <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-2 sm:px-3 py-1 rounded-full shadow-lg">
                                    {transactionData.type}
                                </span>
                                <span className="bg-black/70 backdrop-blur-sm text-white text-xs font-semibold px-2 sm:px-3 py-1 rounded-full shadow-lg">
                                    #{transactionData.reitTicker}
                                </span>
                                <span className="bg-blue-600/90 backdrop-blur-sm text-white text-xs font-semibold px-2 sm:px-3 py-1 rounded-full shadow-lg">
                                    {transactionData.date}
                                </span>
                            </div>

                            {/* News Article Content */}
                            <div className="relative z-10 max-w-4xl">
                                <div className="mb-4 sm:mb-6">
                                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight text-white drop-shadow-2xl mb-2">
                                        {transactionData.newsArticle.title}
                                    </h1>
                                    <p className="text-sm sm:text-base lg:text-lg text-white/90 drop-shadow-xl mb-4">
                                        {transactionData.newsArticle.summary}
                                    </p>
                                </div>
                                
                                {/* Property and REIT Info */}
                                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 text-white/90">
                                    <div className="flex-1">
                                        <p className="text-xs sm:text-sm font-medium">Property</p>
                                        <p className="text-base sm:text-lg font-bold">{transactionData.propertyName}</p>
                                    </div>
                                    <div className="hidden sm:block w-px h-12 bg-white/30"></div>
                                    <div className="flex-1">
                                        <p className="text-xs sm:text-sm font-medium">REIT</p>
                                        <p className="text-base sm:text-lg font-bold">{transactionData.reitName}</p>
                                    </div>
                                    <div className="hidden sm:block w-px h-12 bg-white/30"></div>
                                    <div className="flex-1">
                                        <p className="text-xs sm:text-sm font-medium">Transaction Value</p>
                                        <p className="text-base sm:text-lg font-bold">{transactionData.transactionValue}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                            {boardTexts?.map((t, index) => (
                                <WhiteBoard key={index} label={t.label} value={t.value} />
                            ))}
                        </div>

                        {/* Two-Column Layout */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 border rounded-xl border-gray-200 shadow-sm p-4">
                            {/* Left Column */}
                            <div className="space-y-6 lg:col-span-2">
                                {/* Transaction Overview */}
                                <div className="p-6 rounded-xl  bg-white">
                                    <h2 className="font-semibold text-lg text-gray-900 mb-6">Transaction Overview</h2>
                                    <div className="prose max-w-none">
                                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                            {transactionData.newsArticle.content}
                                        </p>
                                    </div>
                                </div>

                                {/* Asset Details */}
                                <div className="p-6 rounded-xl bg-white">
                                    <h2 className="font-semibold text-lg text-gray-900 mb-6">Asset Details</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-6">
                                        {infoItemsData.map((item, index) => (
                                            <InfoItem key={index} label={item.label} value={item.value} />
                                        ))}
                                    </div>
                                    <div className="text-sm text-gray-600 mb-4">
                                        <p className="font-medium mb-1">Location</p>
                                        <p className="text-[#111827]">{transactionData.location.address}</p>
                                        {transactionData.location.addressJP && (
                                            <p className="mb-4 text-[#111827]">{transactionData.location.addressJP}</p>
                                        )}
                                        <div>
                                            <p className="font-medium mb-1">Nearest station</p>
                                            <p className="font-medium text-[#111827]">{transactionData.location.nearestStation}</p>
                                            {transactionData.location.nearestStationJP && (
                                                <p className="text-[#111827]">
                                                    {transactionData.location.nearestStationJP}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="rounded-lg overflow-hidden border border-gray-200">
                                        {/* Real Map Component */}
                                        <TransactionMapComponent
                                            address={transactionData.location.address}
                                            propertyName={transactionData.propertyName}
                                            className="w-full h-48"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-6">
                                {/* Valuation Summary */}
                                <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                                    <h3 className="font-semibold  text-lg text-gray-900 mb-6">Valuation Summary</h3>
                                    <div className="space-y-4 ">
                                        {summaryItemsData.map((item, index) => (
                                            <SummaryInfoItem 
                                                key={index} 
                                                label={item.label} 
                                                value={item.value} 
                                                icon={item.icon}
                                                subItem={item.subItem}
                                            />
                                        ))}
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-gray-200">
                                        <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                                            <span>View Official Asset Page</span>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                {/* Related Transactions */}
                                <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                                    <h3 className="font-semibold text-lg text-gray-900 mb-6">Related Transactions</h3>
                                    <div className="space-y-4">
                                        <div className="p-4 border border-gray-200 rounded-lg">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Office</span>
                                                <span className="text-sm text-gray-500">Mar 2023</span>
                                            </div>
                                            <h4 className="font-medium text-gray-900 mb-1">Marunouchi Trust Tower</h4>
                                            <p className="text-sm text-gray-600">¥58Bn acquisition by Mitsubishi Estate</p>
                                        </div>
                                        <div className="p-4 border border-gray-200 rounded-lg">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Office</span>
                                                <span className="text-sm text-gray-500">Nov 2022</span>
                                            </div>
                                            <h4 className="font-medium text-gray-900 mb-1">Tokyo Square Garden</h4>
                                            <p className="text-sm text-gray-600">¥73Bn acquisition by Mori Trust</p>
                                        </div>
                                        <div className="p-4 border border-gray-200 rounded-lg">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Office</span>
                                                <span className="text-sm text-gray-500">Aug 2022</span>
                                            </div>
                                            <h4 className="font-medium text-gray-900 mb-1">Otemachi Financial City</h4>
                                            <p className="text-sm text-gray-600">¥91Bn acquisition by DIC</p>
                                        </div>
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-gray-200">
                                        <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                                            <span>View Official Press Release</span>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stay Updated Section */}
                        <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                            <h3 className="font-semibold text-lg text-gray-900 mb-2">Stay Updated</h3>
                            <p className="text-gray-600 mb-4">Get the latest transaction updates and market insights delivered to your inbox.</p>
                            <form className="flex flex-col sm:flex-row sm:items-center gap-3">
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    className="flex-1 rounded-md border border-gray-300 px-4 py-2 text-gray-800 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    className="w-full sm:w-auto px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                                >
                                    Subscribe
                                </button>
                            </form>
                            <p className="text-xs text-gray-500 mt-2 flex items-center gap-2">
                                <input 
                                    type="checkbox" 
                                    className="w-4 h-4 text-[#0075FF] bg-[#0075FF] border-[#0075FF] rounded focus:ring-[#0075FF] focus:ring-2" 
                                    checked 
                                    readOnly 
                                />
                                We respect your privacy. Unsubscribe at any time.
                            </p>
                        </div>

                        {/* Learn More Section */}
                        <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <p className="font-semibold text-gray-900 mb-1">Want to learn more about {transactionData.reitName}?</p>
                                <p className="text-gray-600">Visit the official website for complete information and investor materials.</p>
                            </div>
                            <button className="whitespace-nowrap px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                                <Image src="/assets/icons/visit.svg" alt="Visit" className="inline mr-2 w-4 h-4 align-text-bottom" width={16} height={16} />
                                Official Website
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

function InfoItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col">
            <span className="text-xs text-[#6B7280]"> {label}</span>
            <span className="font-medium text-[#111827]">{value}</span>
        </div>
    );
}

function SummaryInfoItem({ label, value, icon, subItem }: { 
    label: string; 
    value: string; 
    icon: React.ReactNode;
    subItem?: { label: string; value: string; icon: React.ReactNode };
}) {
    if (subItem) {
        return (
            <div className="flex items-start gap-4">
                {/* First item */}
                <div className="flex items-start gap-2 flex-1">
                    <div className="flex items-start">
                        {icon}
                    </div>
                    <div className="flex flex-col">
                        <p className="flex items-center gap-2 text-xs text-[#6B7280]">
                            {label}
                        </p>
                        <p className="font-medium text-[#111827]">{value}</p>
                    </div>
                </div>
                
                {/* Second item */}
                <div className="flex items-start gap-2 flex-1">
                    <div className="flex items-start">
                        {subItem.icon}
                    </div>
                    <div className="flex flex-col">
                        <p className="flex items-center gap-2 text-xs text-[#6B7280]">
                            {subItem.label}
                        </p>
                        <p className="font-medium text-[#111827]">{subItem.value}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-start gap-2">
            <div className="flex items-start">
                {icon}
            </div>
            <div className="flex flex-col">
                <p className="flex items-center gap-2 text-xs text-[#6B7280]">
                    {label}
                </p>
                <p className="font-medium text-[#111827]">{value}</p>
            </div>
        </div>
    );
}

function WhiteBoard({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-3 sm:px-4 py-3 sm:py-4 rounded-lg shadow-sm">
            <p className="text-xs text-[#6B7280]">{label}</p>
            <p className="text-base sm:text-lg lg:text-[20px] font-bold text-[#111827]">{value}</p>
        </div>
    )
}



"use client"

import { useState, useEffect } from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import Link from "next/link";
import BusinessIcon from '@mui/icons-material/Business';
import { CiCalendar } from "react-icons/ci";
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PieChartIcon from '@mui/icons-material/PieChart';
import MapIcon from '@mui/icons-material/Map';
import PieChart from "@/app/components/charts/PieChart";
import HorizontalBarChart from "@/app/components/charts/HorizontalBarChart";
import LineChart from "@/app/components/charts/LineChart";
import BarChart from "@/app/components/charts/BarChart";
import { useParams } from 'next/navigation';

// Database REIT data structure
interface DatabaseREITData {
  id: string;
  jrnId: number;
  tseId: string;
  name: string;
  type: string;
  ipoDate: string;
  fiscalPeriod: string;
  creditRating: string;
  marketCap: number;
  purchasePrice: number;
  bookValue: number;
  appraisalValue: number;
  appraisalVsBv: number;
  navRatio: number;
  dividendYield: number;
  noiYield: number;
  numAssets: number;
  buildingAge: number;
  occupancy: number;
}

export default function REITDetailPage() {
    const params = useParams();
    const id = params.id as string;
    
    const [reitData, setReitData] = useState<DatabaseREITData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch REIT data from database
    useEffect(() => {
        const fetchREITData = async () => {
            try {
                setIsLoading(true);
                setError(null);
                
                // Try to fetch by JRN ID first, then by database ID
                let response = await fetch(`/api/data/reit/${id}`);
                
                if (!response.ok) {
                    // If not found by ID, try to find by JRN ID in all REITs
                    response = await fetch('/api/data/reit');
                    if (response.ok) {
                        const result = await response.json();
                        const foundReit = result.data.find((reit: DatabaseREITData) => 
                            reit.jrnId.toString() === id || reit.id === id
                        );
                        if (foundReit) {
                            setReitData(foundReit);
                        } else {
                            setError('REIT not found');
                        }
                    } else {
                        setError('Failed to fetch REIT data');
                    }
                } else {
                    const result = await response.json();
                    setReitData(result.data);
                }
            } catch (err) {
                console.error('Error fetching REIT data:', err);
                setError('Failed to fetch REIT data');
            } finally {
                setIsLoading(false);
            }
        };

        if (id) {
            fetchREITData();
        }
    }, [id]);

    // Loading state
    if (isLoading) {
        return (
            <>
                <Header isAuthenticated={true} activateTab="REITs" />
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading REIT data...</p>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    // Error state or not found
    if (error || !reitData) {
        return (
            <>
                <Header isAuthenticated={true} activateTab="REITs" />
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-4">REIT Not Found</h1>
                        <p className="text-[#6B7280] mb-6">The requested REIT could not be found.</p>
                        <Link href="/reit-overview" className="text-blue-600 hover:text-blue-800">
                            Back to REIT Overview
                        </Link>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    const boardTexts = [
        { label: "Type", value: reitData.type, icon: <BusinessIcon fontSize="inherit" /> },
        { label: "Dividend Yield", value: `${reitData.dividendYield}%`, icon: <TrendingUpIcon fontSize="inherit" /> },
        { label: "Market Cap", value: `¥${reitData.marketCap}Bn`, icon: <PieChartIcon fontSize="inherit" /> },
        { label: "IPO Date", value: reitData.ipoDate || 'N/A', icon: <CiCalendar style={{ fontSize: '1em' }} /> },
    ];

    // Historical Performance Data
    const historicalData = {
        dividendYield: [
            { month: "Jan", value: 4100 },
            { month: "Feb", value: 3000 },
            { month: "Mar", value: 2000 },
            { month: "Apr", value: 2700 },
            { month: "May", value: 1900 },
            { month: "Jun", value: 2500 },
            { month: "Jul", value: 3600 }
        ],
        navRatio: [
            { month: "Jan", value: 4100 },
            { month: "Feb", value: 3000 },
            { month: "Mar", value: 2000 },
            { month: "Apr", value: 2800 },
            { month: "May", value: 1900 },
            { month: "Jun", value: 2500 },
            { month: "Jul", value: 3600 }
        ],
        marketCap: [
            { month: "Jan", value: 4100 },
            { month: "Feb", value: 3000 },
            { month: "Mar", value: 2000 },
            { month: "Apr", value: 2800 },
            { month: "May", value: 1900 },
            { month: "Jun", value: 2400 },
            { month: "Jul", value: 3500 }
        ]
    };

    // const infoItemsData = [
    //     { label: "REIT Name", value: reitData.reitName },
    //     { label: "Ticker", value: reitData.tseId },
    //     { label: "Type", value: reitData.type },
    //     { label: "Credit Rating", value: reitData.creditRating },
    //     { label: "Fiscal Period", value: reitData.fiscalPeriod },
    //     { label: "Number of Assets", value: `${reitData.numberOfAssets} properties` },
    //     { label: "Building Age", value: reitData.buildingAge },
    //     { label: "Occupancy", value: reitData.occupancy }
    // ];

    // const summaryItemsData = [
    //     {
    //         label: "Market Cap", value: reitData.marketCap, icon: <PieChartIcon fontSize="inherit" />
    //     },
    //     {
    //         label: "Purchase Price", value: reitData.purchasePrice, icon: <FaDollarSign />
    //     },
    //     {
    //         label: "Book Value", value: reitData.bookValue, icon: <FaDollarSign />
    //     },
    //     {
    //         label: "Appraisal Value", value: reitData.appraisalValue, icon: <FaDollarSign />
    //     },
    //     {
    //         label: "Appraisal vs BY", value: reitData.appraisalVsBY, icon: <TrendingUpIcon fontSize="inherit" />
    //     },
    //     {
    //         label: "NAV Ratio", value: reitData.navRatio.toFixed(2), icon: <LocationCityIcon fontSize="inherit" />
    //     },
    //     {
    //         label: "Dividend Yield", value: reitData.dividendYield, icon: <FaDollarSign />
    //     },
    //     {
    //         label: "NOI Yield", value: reitData.noiYield, icon: <FaDollarSign />
    //     }
    // ];

    const similarREITs = [
        {
            name: "Japan Real Estate Investment",
            type: "Office",
            yield: "3.4%",
            ticker: "8952"
        },
        {
            name: "OREX JREIT",
            type: "Office",
            yield: "3.5%",
            ticker: "8953"
        },
        {
            name: "Kandwix Office Investment",
            type: "Office",
            yield: "3.8%",
            ticker: "8972"
        }
    ];

    // const historicalEvents = [
    //     {
    //         year: "2003",
    //         title: "Building Completion",
    //         description: "Completion of the main office tower with state-of-the-art facilities."
    //     },
    //     {
    //         year: "2007",
    //         title: "REIT Acquisition",
    //         description: "Property acquired by the current REIT structure."
    //     },
    //     {
    //         year: "2012",
    //         title: "Major Renovation",
    //         description: "Significant interior renovations and facility upgrades."
    //     },
    //     {
    //         year: "2020",
    //         title: "Sustainability Certification",
    //         description: "Achieved LEED Platinum certification for environmental sustainability."
    //     }
    // ];

    return (
        <>
            <Header isAuthenticated={true} activateTab="REITs" />
            <section className="w-full bg-white">
                <div className="flex flex-col gap-6 justify-center mx-auto max-w-7xl h-full py-6">
                    <Link href="/reit-overview" className="text-[#1D4ED8] hover:text-[#1D4ED9] text-[14px] flex items-center gap-1">
                        <KeyboardBackspaceIcon /> Back to REIT Overview
                    </Link>

                    <div className="flex flex-col gap-8">
                        {/* Hero Section */}
                        <div
                            className="relative rounded-xl border border-gray-200 shadow-sm h-64 bg-cover bg-center text-white p-6 flex flex-col justify-end overflow-hidden"
                            style={{ backgroundImage: "url('/assets/img/transaction/office.png')" }}
                        >
                            {/* Gradient overlay for better text visibility */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                            
                            {/* Tags */}
                            <div className="absolute bottom-20 left-6 flex space-x-2 z-10">
                                <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                                    {reitData.type}
                                </span>
                                <span className="bg-black/70 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                                    #{reitData.tseId}
                                </span>
                            </div>

                            {/* Text Content */}
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold leading-tight text-white drop-shadow-2xl">{reitData.name}</h3>
                                <p className="text-sm font-medium text-white/90 drop-shadow-xl">Ticker: {reitData.tseId}</p>
                            </div>
                        </div>

                        {/* Key Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            {boardTexts?.map((item, index) => (
                                <MetricCard key={index} label={item.label} value={item.value} icon={item.icon} />
                            ))}
                        </div>

                        {/* About Section */}
                        <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                            <h2 className="font-semibold text-lg text-gray-900 mb-6">About {reitData.name}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* REIT Summary */}
                                <div className="space-y-3">
                                    <h3 className="font-medium text-gray-900 text-sm">REIT Summary</h3>
                                    <p className="text-[#6B7280] text-sm leading-relaxed">
                                        {reitData.name} is a leading Japanese REIT specializing in {reitData.type.toLowerCase()} properties. 
                                        With a portfolio of {reitData.numAssets} properties and a market capitalization of ¥{reitData.marketCap}Bn, 
                                        this REIT offers investors exposure to high-quality real estate assets across Japan. 
                                        The portfolio maintains strong occupancy rates of {reitData.occupancy}% and delivers consistent 
                                        dividend yields of {reitData.dividendYield}%, making it an attractive investment option 
                                        for income-focused investors.
                                    </p>
                                </div>

                                {/* Company Information */}
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#6B7280] text-sm">Fiscal Period</span>
                                        <span className="font-medium text-gray-900 text-sm">{reitData.fiscalPeriod}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#6B7280] text-sm">Asset Management Company</span>
                                        <span className="font-medium text-gray-900 text-sm">XYMAX Asset Management Co., Ltd.</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#6B7280] text-sm">Sponsor Company</span>
                                        <span className="font-medium text-gray-900 text-sm">XYMAX Group Holdings</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#6B7280] text-sm">Credit Rating</span>
                                        <span className="font-medium text-gray-900 text-sm">{reitData.creditRating}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Portfolio Overview */}
                        <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                            <h2 className="font-semibold text-lg text-gray-900 mb-6">Portfolio Overview</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Property Type Distribution */}
                                <div>
                                    <h3 className="font-medium text-gray-900 mb-4">Property Type Distribution</h3>
                                    <PieChart 
                                        data={[
                                            {
                                                label: reitData.type,
                                                value: reitData.numAssets,
                                                color: '#2563EB' // Blue for the main type
                                            }
                                        ]}
                                        size={120}
                                        strokeWidth={20}
                                    />
                                </div>

                                {/* Geographical Distribution */}
                                <div>
                                    <h3 className="font-medium text-gray-900 mb-4">Geographical Distribution</h3>
                                    <HorizontalBarChart 
                                        data={[
                                            { label: "Tokyo", value: reitData.numAssets, color: "#2563EB" },
                                            { label: "Osaka", value: 0, color: "#2563EB" },
                                            { label: "Nagoya", value: 0, color: "#2563EB" },
                                            { label: "Other", value: 0, color: "#2563EB" }
                                        ]}
                                        maxWidth={160}
                                        height={8}
                                        showPercentage={true}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Financial Information */}
                        <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                            <h2 className="font-semibold text-lg text-gray-900 mb-6">Financial Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {/* Row 1 */}
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">Market Cap</p>
                                    <p className="text-[20px] font-bold text-[#111827]">¥{reitData.marketCap}Bn</p>
                                </div>
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">Acquisition Value</p>
                                    <p className="text-[20px] font-bold text-[#111827]">¥{reitData.purchasePrice}Bn</p>
                                </div>
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">Book Value</p>
                                    <p className="text-[20px] font-bold text-[#111827]">¥{reitData.bookValue}Bn</p>
                                </div>
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">Appraisal Value</p>
                                    <p className="text-[20px] font-bold text-[#111827]">¥{reitData.appraisalValue}Bn</p>
                                </div>

                                {/* Row 2 */}
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">Unrealized Gains</p>
                                    <p className="text-[20px] font-bold text-[#111827]">{reitData.appraisalVsBv}%</p>
                                </div>
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">Dividend Yield</p>
                                    <p className="text-[20px] font-bold text-[#111827]">{reitData.dividendYield}%</p>
                                </div>
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">NAV Ratio</p>
                                    <p className="text-[20px] font-bold text-[#111827]">{reitData.navRatio}</p>
                                </div>
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">NOI Yield</p>
                                    <p className="text-[20px] font-bold text-[#111827]">{reitData.noiYield}%</p>
                                </div>

                                {/* Row 3 */}
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">Implied Cap Rate</p>
                                    <p className="text-[20px] font-bold text-[#111827]">{reitData.noiYield}%</p>
                                </div>
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]"># of Assets</p>
                                    <p className="text-[20px] font-bold text-[#111827]">{reitData.numAssets}</p>
                                </div>
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">Avg. Building Age</p>
                                    <p className="text-[20px] font-bold text-[#111827]">{reitData.buildingAge} years</p>
                                </div>
                                <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
                                    <p className="text-xs text-[#6B7280]">Occupancy</p>
                                    <p className="text-[20px] font-bold text-[#111827]">{reitData.occupancy}%</p>
                                </div>
                            </div>
                        </div>

                        {/* Historical Performance */}
                        <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                            <h2 className="font-semibold text-lg text-gray-900 mb-6">Historical Performance</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <LineChart
                                    data={historicalData.dividendYield}
                                    title="Dividend Yield"
                                    color="#2563EB"
                                    maxValue={4000}
                                />
                                <LineChart
                                    data={historicalData.navRatio}
                                    title="NAV Ratio"
                                    color="#10B981"
                                    maxValue={4000}
                                />
                                <BarChart
                                    data={historicalData.marketCap}
                                    title="Market Cap"
                                    color="#2563EB"
                                    maxValue={4000}
                                />
                            </div>
                        </div>

                        {/* Similar REITs */}
                        <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                            <h2 className="font-semibold text-lg text-gray-900 mb-6">Similar REITs</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {similarREITs.map((reit, index) => (
                                    <div key={index} className="p-4 border border-gray-200 rounded-lg bg-white">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <h3 className="font-medium text-gray-900 text-sm">{reit.name}</h3>
                                            </div>
                                            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">
                                                {reit.type}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center mb-4">
                                            <span className="text-xs text-gray-500">#{reit.ticker}</span>
                                            <span className="text-green-600 font-medium text-sm">{reit.yield}</span>
                                        </div>
                                        <button className="w-full border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 font-medium text-sm py-2 px-3 rounded-md transition-colors">
                                            View Details
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Learn More Section */}
                        <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <p className="font-semibold text-gray-900 mb-1">Want to learn more about {reitData.name}?</p>
                                <p className="text-[#6B7280]">Visit the official website for complete information and investor materials.</p>
                            </div>
                            <button className="whitespace-nowrap px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                                <MapIcon className="inline mr-2" fontSize="small" />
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

function MetricCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-2 items-start border border-[#F3F4F6] px-4 py-4 rounded-lg shadow-sm">
            <div className="flex items-center gap-2 text-[#6B7280]">
                {icon}
                <span className="text-xs">{label}</span>
            </div>
            <p className="text-[20px] font-bold text-[#111827]">{value}</p>
        </div>
    );
}

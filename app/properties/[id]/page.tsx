"use client"

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import Link from "next/link";
// import Image from "next/image";
import BusinessIcon from '@mui/icons-material/Business';
import { CiCalendar } from "react-icons/ci";
import { FaDollarSign } from "react-icons/fa";
import LocationCityIcon from '@mui/icons-material/LocationCity';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
// import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useParams } from 'next/navigation';
import { completeMockProperties } from "@/lib/map-mockup-data";
// import { getPropertyTypeColor } from "@/lib/map-mockup-data";
import TransactionMapComponent from '@/app/components/map/TransactionMapComponent';
import LanguageIcon from '@mui/icons-material/Language';
import { formatCurrency, formatNRA } from '@/lib/format-utils';


export default function PropertyDetailPage() {
    const params = useParams();
    const id = params.id as string;
    
    // Find the property data based on the ID
    const propertyData = completeMockProperties.find(property => property.id === id);
    
    if (!propertyData) {
        return (
            <>
                <Header isAuthenticated={true} activateTab="Map" />
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h1>
                        <p className="text-[#6B7280] mb-6">The requested property could not be found.</p>
                        <Link href="/map" className="text-blue-600 hover:text-blue-800">
                            Back to Map
                        </Link>
                    </div>
                </div>
                <Footer />
            </>
        );
    }


    const boardTexts = [
        { label: "Property Type", value: propertyData.type },
        { label: "NOI Yield", value: `${propertyData.noiYield}%` },
        { label: "Year Built", value: propertyData.yearBuilt.toString() },
        { label: "NRA", value: formatNRA(propertyData.nra) },
        { label: "Acquisition Value", value: formatCurrency(propertyData.acquisitionPrice) },
    ];

    const infoItemsData = [
        { label: "Property Name", value: propertyData.name },
        { label: "Type", value: propertyData.type },
        { label: "Year Built", value: propertyData.yearBuiltDate || propertyData.yearBuilt.toString() },
        { label: "Floors", value: propertyData.floors || "N/A" },
        { label: "Land Area", value: propertyData.landArea || "N/A" },
        { label: "GBA", value: propertyData.gba || "N/A" },
        { label: "NRA", value: formatNRA(propertyData.nra) },
        { label: "Units", value: propertyData.units || "N/A" },
        { label: "Occupancy", value: propertyData.occupancy || "N/A" },
    ];

    const summaryItemsData = [
        {
            label: "REIT Name", value: propertyData.reitName, icon: <BusinessIcon fontSize="inherit" className="text-blue-600" />
        },
        {
            label: "Year Acquired", value: propertyData.yearAcquired || "N/A", icon: <CiCalendar style={{ fontSize: '1em' }} className="text-blue-600" />
        },
        { 
            label: "Acquisition Value", 
            value: formatCurrency(propertyData.acquisitionPrice), 
            icon: <FaDollarSign className="text-blue-600" />,
            subItem: { label: "Value per NRA", value: formatCurrency(propertyData.acquisitionPricePerTsubo), icon: <LocationCityIcon fontSize="inherit" className="text-blue-600" /> }
        },
        { label: "NOI Yield", value: `${propertyData.noiYield}%`, icon: <FaDollarSign className="text-blue-600" /> },
        { label: "NOI at Acquisition", value: propertyData.noiAtAcquisition ? formatCurrency(propertyData.noiAtAcquisition) : "N/A", icon: <FaDollarSign className="text-blue-600" /> },
        { 
            label: "Latest Appraisal Value", 
            value: formatCurrency(propertyData.appraisalValue), 
            icon: <FaDollarSign className="text-blue-600" />,
            subItem: { label: "Appraisal Value per NRA", value: formatCurrency(propertyData.appraisalValuePerTsubo), icon: <LocationCityIcon fontSize="inherit" className="text-blue-600" /> }
        },
        { label: "Appraisal Date", value: propertyData.appraisalDate || "N/A", icon: <AccessTimeIcon fontSize="inherit" className="text-blue-600" /> },
        { label: "LTM NOI", value: propertyData.ltmNoi ? formatCurrency(propertyData.ltmNoi) : "N/A", icon: <FaDollarSign className="text-blue-600" /> }
    ];

    // Get property type image
    const getPropertyImage = (type: string) => {
        switch (type) {
            case 'Office':
                return '/assets/img/transaction/office.png';
            case 'Residential':
                return '/assets/img/residential.png';
            case 'Retail':
                return '/assets/img/retail.png';
            case 'Logistics':
                return '/assets/img/transaction/logistics.png';
            default:
                return '/assets/img/transaction/office.png';
        }
    };

    // Similar properties in the same area/type
    // const similarProperties = completeMockProperties
    //     .filter(prop => prop.id !== propertyData.id && (prop.type === propertyData.type || prop.location.prefecture === propertyData.location.prefecture))
    //     .slice(0, 3);

    return (
        <>
            <Header isAuthenticated={true} activateTab="Map" />
            <section className="w-full bg-white">
                <div className="flex flex-col gap-6 justify-center mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 py-6">
                    <Link href="/map" className="text-[#1D4ED8] hover:text-[#1D4ED9] text-[14px] flex items-center gap-1">
                        <KeyboardBackspaceIcon /> Back to Map
                    </Link>

                    <div className="flex flex-col gap-6 sm:gap-8">
                        {/* Hero Section with Property Image */}
                        <div
                            className="relative rounded-xl border border-gray-200 shadow-sm h-64 bg-cover bg-center text-white p-4 sm:p-6 flex flex-col justify-end overflow-hidden"
                            style={{ backgroundImage: `url('${getPropertyImage(propertyData.type)}')` }}
                        >
                            {/* Gradient overlay for better text visibility */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                            
                            {/* Tags - positioned over the sofa area like in the screenshot */}
                            <div className="absolute bottom-28 left-6 flex gap-2 z-10">
                                <span 
                                    className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full shadow-lg w-fit"
                                >
                                    {propertyData.type}
                                </span>
                                <span className="bg-transparent text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg w-fit">
                                    #{propertyData.id}
                                </span>
                            </div>

                            {/* Property Content - positioned below the tags */}
                            <div className="relative z-10">
                                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight text-white drop-shadow-2xl mb-1">
                                    {propertyData.name}
                                </h1>
                                <p className="text-sm sm:text-base lg:text-lg text-white/90 drop-shadow-xl">
                                    {propertyData.reitName}
                                </p>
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
                                {/* Property Overview */}
                                {/* <div className="p-6 rounded-xl bg-white">
                                    <h2 className="font-semibold text-lg text-gray-900 mb-6">Property Overview</h2>
                                    <div className="prose max-w-none">
                                        <p className="text-gray-700 leading-relaxed">
                                            {propertyData.name} is a {propertyData.type.toLowerCase()} property strategically located in {propertyData.location.district}, {propertyData.location.prefecture}. 
                                            Built in {propertyData.yearBuilt}, this property spans {formatNRA(propertyData.nra)} and is managed by {propertyData.reitName}. 
                                            The property generates a NOI yield of {propertyData.noiYield}% and has been appraised at {formatCurrency(propertyData.appraisalValue)}, 
                                            representing strong investment fundamentals in the Japanese real estate market.
                                        </p>
                                    </div>
                                </div> */}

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
                                        <div className="flex items-start gap-2 mb-2">
                                            <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                            </svg>
                                            <div>
                                                <p className="font-medium text-[#111827]">{propertyData.location.address}</p>
                                                {propertyData.location.addressJapanese && (
                                                    <p className="text-[#111827]">{propertyData.location.addressJapanese}</p>
                                                )}
                                            </div>
                                        </div>
                                        {propertyData.nearestStation && (
                                            <div className="mt-2">
                                                <p className="font-medium mb-1">Nearest station:</p>
                                                <p className="font-medium text-[#111827]">{propertyData.nearestStation.walkingTime} from {propertyData.nearestStation.name}</p>
                                                {propertyData.nearestStation.nameJapanese && (
                                                    <p>{propertyData.nearestStation.nameJapanese}</p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    <div className="rounded-lg overflow-hidden border border-gray-200">
                                        {/* Real Map Component */}
                                        <TransactionMapComponent
                                            address={propertyData.location.address}
                                            propertyName={propertyData.name}
                                            className="w-full h-48"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-6">
                                {/* Valuation Summary */}
                                <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                                    <h3 className="font-semibold text-lg text-gray-900 mb-6">Valuation Summary</h3>
                                    <div className="space-y-4">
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
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                            <span>View Official Asset Page</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Similar Properties */}
                                {/* {similarProperties.length > 0 && (
                                    <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                                        <h3 className="font-semibold text-lg text-gray-900 mb-6">Similar Properties</h3>
                                        <div className="space-y-4">
                                            {similarProperties.map((property, index) => (
                                                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span 
                                                            className="text-white text-xs font-semibold px-2 py-1 rounded-full"
                                                            style={{ backgroundColor: getPropertyTypeColor(property.type) }}
                                                        >
                                                            {property.type}
                                                        </span>
                                                        <span className="text-sm text-gray-500">#{property.id}</span>
                                                    </div>
                                                    <h4 className="font-medium text-gray-900 mb-1">{property.name}</h4>
                                                    <p className="text-sm text-gray-600">{property.reitName}</p>
                                                    <p className="text-sm text-green-600 font-medium">{property.noiYield}% NOI Yield</p>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-6 pt-4 border-t border-gray-200">
                                            <Link 
                                                href="/map"
                                                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                                            >
                                                <span>View All Properties</span>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                )} */}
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
                                    className="w-4 h-4 text-blue-600 bg-blue-600 border-blue-600 rounded focus:ring-blue-600 focus:ring-2" 
                                    checked 
                                    readOnly 
                                />
                                We respect your privacy. Unsubscribe at any time.
                            </p>
                        </div>

                        {/* Learn More Section */}
                        <div className="p-6 rounded-xl border border-gray-200 shadow-sm bg-blue-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <p className="font-semibold text-gray-900 mb-1">Want to learn more about {propertyData.reitName}?</p>
                                <p className="text-gray-600">Visit the official website for complete information and investor materials.</p>
                            </div>
                            <button 
                                className="whitespace-nowrap px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
                                onClick={() => propertyData.reitWebsite && window.open(propertyData.reitWebsite, '_blank')}
                            >
                                <LanguageIcon className="text-white" />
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

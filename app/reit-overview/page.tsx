"use client"

import { useState, useEffect } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import FilterPanel from "../components/reit/FilterPanel";
import REITTable from "../components/reit/REITTable";
import REITCard from "../components/basic/REITCard";
import PaginationCmp from "../components/basic/Pagination";
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import FilterListIcon from '@mui/icons-material/FilterList';
import { FilterData, ViewMode, REITType } from "@/lib/reit-types";

import { REITData } from "@/lib/reit-types";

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

export default function REITOverview() {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [viewMode, setViewMode] = useState<ViewMode>('table');
    const [searchKeyword, setSearchKeyword] = useState('');
    const [selectedREITType, setSelectedREITType] = useState('All REIT Types');
    const [selectedMarketCap, setSelectedMarketCap] = useState('All Market Cap');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [reitData, setReitData] = useState<DatabaseREITData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    // Fetch REIT data from database
    useEffect(() => {
        const fetchREITData = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const response = await fetch('/api/data/reit');
                
                if (response.ok) {
                    const result = await response.json();
                    if (result.data && Array.isArray(result.data)) {
                        setReitData(result.data);
                    } else {
                        setReitData([]);
                    }
                } else {
                    setError('Failed to fetch REIT data');
                    setReitData([]);
                }
            } catch (err) {
                console.error('Error fetching REIT data:', err);
                setError('Failed to fetch REIT data');
                setReitData([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchREITData();
    }, []);

    const handleApplyFilters = (newFilters: FilterData) => {
        // setFilters(newFilters);
        // Sync the advanced filters with the main filter inputs
        if (newFilters.search !== '') {
            setSearchKeyword(newFilters.search);
        }
        if (newFilters.reitType !== 'All REIT Types') {
            setSelectedREITType(newFilters.reitType);
        }
        // Reset to first page when filters change
        setCurrentPage(1);
        // if (newFilters.marketCap !== 'All Market Cap') {
        //     setSelectedMarketCap(newFilters.marketCap);
        // }
    };

    // Convert database data to expected REITData format
    const convertToREITData = (dbData: DatabaseREITData[]): REITData[] => {
        return dbData.map(reit => ({
            id: reit.id,
            jrnId: reit.jrnId,
            tseId: reit.tseId,
            name: reit.name,
            ticker: reit.tseId,
            reitType: reit.type,
            ipoDate: reit.ipoDate,
            fiscalPeriod: reit.fiscalPeriod,
            creditRating: reit.creditRating,
            marketCap: `${reit.marketCap}Bn`,
            purchasePrice: `${reit.purchasePrice}Bn`,
            bookValue: `${reit.bookValue}Bn`,
            appraisalValue: `${reit.appraisalValue}Bn`,
            appraisalVsBv: reit.appraisalVsBv,
            navRatio: reit.navRatio,
            dividendYield: `${reit.dividendYield}%`,
            noiYield: `${reit.noiYield}%`,
            impliedCapRate: `${reit.noiYield}%`, // Using NOI Yield as Implied Cap Rate
            numAssets: reit.numAssets,
            buildingAge: reit.buildingAge,
            occupancy: reit.occupancy,
            properties: reit.numAssets
        }));
    };

    const convertedREITs = convertToREITData(reitData);

    const filteredREITs = convertedREITs.filter(reit => {
        // Safety check - ensure reit exists and has required properties
        if (!reit || !reit.name || !reit.tseId || !reit.reitType) {
            console.warn('Invalid REIT data found:', reit);
            return false;
        }
        
        // Keyword search filter
        if (searchKeyword && !reit.name.toLowerCase().includes(searchKeyword.toLowerCase()) && 
            !reit.tseId.toLowerCase().includes(searchKeyword.toLowerCase())) {
            return false;
        }
        
        // REIT type filter
        if (selectedREITType !== 'All REIT Types' && reit.reitType !== selectedREITType) {
            return false;
        }
        
        // Market cap filter
        if (selectedMarketCap !== 'All Market Cap') {
            const marketCapValue = parseFloat(reit.marketCap.replace('Bn', ''));
            switch (selectedMarketCap) {
                case 'Small Cap':
                    if (marketCapValue >= 100) return false; // Small cap: < 100B
                    break;
                case 'Mid Cap':
                    if (marketCapValue < 100 || marketCapValue >= 500) return false; // Mid cap: 100B - 499B
                    break;
                case 'Large Cap':
                    if (marketCapValue < 500) return false; // Large cap: >= 500B
                    break;
            }
        }
        
        return true;
    });

    // Calculate pagination
    const totalItems = filteredREITs.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedREITs = filteredREITs.slice(startIndex, endIndex);

    // Handle page change
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Handle items per page change
    const handleItemsPerPageChange = (newItemsPerPage: number) => {
        setItemsPerPage(newItemsPerPage);
        setCurrentPage(1); // Reset to first page when changing items per page
    };

    // Convert to REITCard format for card view
    const cardREITs = paginatedREITs.map(reit => ({
        id: reit.id,
        type: reit.reitType as REITType,
        tseId: reit.tseId?.toString() || '',
        marketCap: reit.marketCap,
        object: reit.name,
        company: reit.ticker,
        location: 'Japan', // Default location since not in database
        priceJPY: reit.marketCap,
        date: reit.ipoDate || '2024-01-15', // Use IPO date if available
        txYield: reit.dividendYield,
        cap_rate: reit.impliedCapRate,
        occupancy: `${reit.occupancy}%`
    }));

    return (
        <>
            <Header isAuthenticated={true} activateTab="REITs" />
            <section className="w-full bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
                    {/* Header Section */}
                    <div className="flex flex-col gap-4 lg:gap-6 mb-6 lg:mb-8">
                        <button className="text-[#1D4ED8] hover:text-[#1D4ED9] text-[14px] hover:cursor-pointer flex items-center gap-2 w-fit">
                            <KeyboardBackspaceIcon fontSize="small" />
                            Back
                        </button>
                        <div>
                            <h1 className="text-[#111827] font-bold text-[20px] sm:text-[24px] lg:text-[26px] mb-2">REIT Overview</h1>
                            <p className="text-[#4B5563] text-sm sm:text-base">Comprehensive data on all Japanese REITs</p>
                        </div>
                    </div>

                    {/* Filter Section */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 mb-6 lg:mb-8">
                        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-1 w-full">
                                <input
                                    type="text"
                                    placeholder="Search by name, ticker..."
                                    value={searchKeyword}
                                    onChange={(e) => {
                                        setSearchKeyword(e.target.value);
                                        setCurrentPage(1); // Reset to first page when searching
                                    }}
                                    className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:min-w-[200px] lg:min-w-[250px] text-[#9CA3AF] focus:text-[#374151] text-sm sm:text-base"
                                />
                                <select 
                                    value={selectedREITType}
                                    onChange={(e) => {
                                        setSelectedREITType(e.target.value);
                                        setCurrentPage(1); // Reset to first page when filtering
                                    }}
                                    className="px-3 sm:px-4 py-2 pr-8 sm:pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:min-w-[180px] lg:min-w-[200px] text-[#9CA3AF] focus:text-[#374151] text-sm sm:text-base"
                                >
                                    <option>All REIT Types</option>
                                    <option>Hotel</option>
                                    <option>Office</option>
                                    <option>Diversified</option>
                                    <option>Residential</option>
                                    <option>Logistics</option>
                                    <option>Retail</option>
                                    <option>Healthcare</option>
                                </select>
                                {/* <select 
                                    value={selectedMarketCap}
                                    onChange={(e) => setSelectedMarketCap(e.target.value)}
                                    className="px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[200px] text-[#9CA3AF] focus:text-[#374151]"
                                >
                                    <option>All Market Cap</option>
                                    <option>Small Cap</option>
                                    <option>Mid Cap</option>
                                    <option>Large Cap</option>
                                </select> */}
                            </div>
                            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                                <button
                                    onClick={() => {
                                        setSearchKeyword('');
                                        setSelectedREITType('All REIT Types');
                                        setSelectedMarketCap('All Market Cap');
                                        setCurrentPage(1); // Reset to first page when clearing filters
                                    }}
                                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm sm:text-base"
                                >
                                    Clear Filters
                                </button>
                                <button
                                    onClick={() => setIsFilterOpen(true)}
                                    className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
                                >
                                    <FilterListIcon fontSize="small" />
                                    Advanced Filters
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* REIT Data Section */}
                    <div className="mb-8">
                        {isLoading ? (
                            <div className="flex items-center justify-center py-12">
                                <div className="text-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                                    <p className="text-gray-600">Loading REIT data...</p>
                                </div>
                            </div>
                        ) : error ? (
                            <div className="text-center py-8">
                                <div className="text-red-600 mb-4">
                                    <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading REIT Data</h3>
                                <p className="text-gray-600 mb-4">{error}</p>
                                <button 
                                    onClick={() => window.location.reload()} 
                                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                                >
                                    Try Again
                                </button>
                            </div>
                        ) : reitData.length === 0 ? (
                            <div className="text-center py-8">
                                <div className="text-gray-400 mb-4">
                                    <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 mb-2">No REIT Data</h3>
                                <p className="text-gray-600">There is no REIT data available. Please contact the administrator.</p>
                            </div>
                        ) : viewMode === 'table' ? (
                            <REITTable 
                                reits={paginatedREITs} 
                                viewMode={viewMode} 
                                onViewModeChange={setViewMode} 
                            />
                        ) : (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <div className="text-sm text-gray-600">
                                        Showing {paginatedREITs.length} of {filteredREITs.length} REITs
                                    </div>
                                    <div className="flex bg-gray-100 rounded-lg p-1">
                                        <button
                                            onClick={() => setViewMode('table')}
                                            className="px-4 py-2 rounded-md text-sm font-medium transition-colors text-gray-600 hover:text-gray-900"
                                        >
                                            Table
                                        </button>
                                        <button
                                            onClick={() => setViewMode('cards')}
                                            className="px-4 py-2 rounded-md text-sm font-medium transition-colors bg-white text-blue-600 shadow-sm"
                                        >
                                            Cards
                                        </button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                                    {cardREITs.length > 0 ? (
                                        cardREITs.map((reit) => {
                                            console.log('Rendering REIT:', reit); // Debug log
                                            return (
                                                <REITCard 
                                                    key={reit.id}
                                                    id={reit.id}
                                                    type={reit.type}
                                                    tseId={reit.tseId || ''}
                                                    marketCap={reit.marketCap || ''}
                                                    object={reit.object}
                                                    company={reit.company}
                                                    location={reit.location}
                                                    priceJPY={reit.priceJPY}
                                                    date={reit.date}
                                                    txYield={reit.txYield}
                                                    cap_rate={reit.cap_rate}
                                                    occupancy={reit.occupancy}
                                                />
                                            );
                                        })
                                    ) : (
                                        <div className="col-span-full text-center py-8 text-gray-500">
                                            No REITs found matching the current filters.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Pagination Section */}
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-4">
                            <div className="text-[#374151]">
                                Showing {startIndex + 1} to {Math.min(endIndex, totalItems)} of {totalItems} results
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600">Items per page:</span>
                                <select
                                    value={itemsPerPage}
                                    onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                                    className="px-2 py-1 text-[#374151] border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value={5}>5</option>
                                    <option value={10}>10</option>
                                    <option value={20}>20</option>
                                    <option value={50}>50</option>
                                </select>
                            </div>
                        </div>
                        {totalPages > 1 && (
                            <PaginationCmp 
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        )}
                    </div>
                </div>
            </section>

            {/* Filter Panel Modal */}
            <FilterPanel 
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                onApplyFilters={handleApplyFilters}
            />
            
            <Footer />
        </>
    );
}


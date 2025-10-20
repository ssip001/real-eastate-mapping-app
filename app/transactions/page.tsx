"use client"

import { TransactionObject } from "@/lib/types";
import { latestTransactions } from "@/lib/transactions";
import Footer from "../components/Footer";
import Header from "../components/Header";
import TransactionCard from "../components/basic/TransactionCard";
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import PaginationCmp from "../components/basic/Pagination";
import { useState } from "react";
import { PropertyData } from "@/lib/map-types";
import { getPropertyTypeColor } from "@/lib/map-mockup-data";

export default function Transactions() {
    const [selectedTransactionTypes, setSelectedTransactionTypes] = useState<TransactionObject[]>(["All"]);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(9); // Default to 9 for 3x3 grid
    
    const transactionTypes = ["All", "Office", "Residential", "Logistics", "Hotel", "Retail"] as TransactionObject[];

    // Filter transactions based on search and type
    const filteredTransactions = latestTransactions.filter(transaction => {
        // Search filter
        if (searchKeyword && !transaction.object.toLowerCase().includes(searchKeyword.toLowerCase()) && 
            !transaction.desc.toLowerCase().includes(searchKeyword.toLowerCase())) {
            return false;
        }
        
        // Debug logging
        console.log('=== FILTER DEBUG ===');
        console.log('Selected types:', selectedTransactionTypes);
        console.log('Transaction type:', transaction.type);
        console.log('Transaction object:', transaction.object);
        
        // Type filter - if "All" is selected, show all transactions
        if (selectedTransactionTypes.includes("All")) {
            console.log('✓ Showing transaction (All selected)');
            return true;
        }
        
        // If specific types are selected (and "All" is not), show only transactions matching those types
        // Filter out "All" from selectedTransactionTypes to get only actual property types
        const actualSelectedTypes = selectedTransactionTypes.filter(type => type !== "All");
        if (actualSelectedTypes.length > 0) {
            const shouldShow = actualSelectedTypes.includes(transaction.type);
            console.log('Should show transaction:', shouldShow);
            return shouldShow;
        }
        
        // Fallback: show all transactions
        console.log('✓ Showing transaction (fallback)');
        return true;
    });

    // Calculate pagination
    const totalItems = filteredTransactions.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedTransactions = filteredTransactions.slice(startIndex, endIndex);

    // Handle page change
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Handle items per page change
    const handleItemsPerPageChange = (newItemsPerPage: number) => {
        setItemsPerPage(newItemsPerPage);
        setCurrentPage(1); // Reset to first page when changing items per page
    };

    // Handle filter changes with proper multi-selection logic
    const handleTransactionTypeChange = (type: TransactionObject) => {
        console.log('=== CLICK DEBUG ===');
        console.log('Clicked type:', type);
        console.log('Current selected types:', selectedTransactionTypes);
        
        setSelectedTransactionTypes(prev => {
            console.log('Previous state:', prev);
            
            // If clicking "All"
            if (type === "All") {
                // If "All" is already selected, keep it selected (no change)
                if (prev.includes("All")) {
                    console.log('All already selected, no change');
                    return prev;
                } else {
                    // If "All" is not selected, select only "All" (deselect all others)
                    console.log('Selecting All, deselecting others');
                    return ["All"];
                }
            }
            
            // If clicking a specific type (not "All")
            if (prev.includes(type)) {
                // Remove the clicked type from selection
                const newSelection = prev.filter(t => t !== type);
                console.log('Removing type, new selection:', newSelection);
                
                // If no types left after removal, select "All"
                if (newSelection.length === 0) {
                    console.log('No types left, selecting All');
                    return ["All"];
                }
                
                return newSelection;
            } else {
                // Add the clicked type to selection
                // First, remove "All" if it exists (since we're selecting specific types)
                const withoutAll = prev.filter(t => t !== "All");
                const finalSelection = [...withoutAll, type];
                console.log('Adding type, final selection:', finalSelection);
                return finalSelection;
            }
        });
        setCurrentPage(1); // Reset to first page when filtering
    };

    // Handle search changes
    const handleSearchChange = (value: string) => {
        setSearchKeyword(value);
        setCurrentPage(1); // Reset to first page when searching
    };

    return (
        <>
            <Header isAuthenticated={true} activateTab="Transactions" />
            <section className="w-full bg-white">
                <div className="flex flex-col gap-6 lg:gap-8 justify-center mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
                    <div className="flex flex-col gap-6 lg:gap-8 justify-center items-start">
                        <p className="text-[#1D4ED8] hover:text-[#1D4ED9] text-[14px] hover:cursor-pointer flex items-center gap-1">
                            <KeyboardBackspaceIcon fontSize="small"/> Back
                        </p>
                        <div>
                            <p className="text-[#111827] font-bold text-[20px] sm:text-[24px] lg:text-[26px]">Transaction Updates</p>
                            <p className="text-[#4B5563] text-sm sm:text-base">Stay informed about the latest deals in Japan&apos;s REIT market</p>
                        </div>
                        <input 
                            type="text" 
                            className="px-4 sm:px-6 lg:px-8 h-[45px] sm:h-[45px] w-full border border-[#D1D5DB] rounded-lg text-[#374151] text-sm sm:text-base" 
                            placeholder="Search transactions by keyword, company, or location..." 
                            value={searchKeyword}
                            onChange={(e) => handleSearchChange(e.target.value)}
                        />

                        <div className="flex flex-wrap gap-2">
                            {transactionTypes?.map((type_label, index) => {
                                const isSelected = selectedTransactionTypes.includes(type_label);
                                return (
                                    <button
                                        key={`${type_label}-${index}`} 
                                        type="button"
                                        className={`text-sm sm:text-base px-3 py-2 rounded-full whitespace-nowrap transition-all duration-150 ${
                                            isSelected ? "ring-2 ring-offset-1" : "opacity-50 hover:opacity-90"
                                        } active:scale-95 active:shadow-inner`} 
                                        onClick={() => handleTransactionTypeChange(type_label)}
                                        style={{ backgroundColor: type_label === "All" ? '#1D4ED8' : getPropertyTypeColor(type_label as PropertyData['type']), color: "#fff" }}
                                    >
                                        {type_label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    
                    {/* Results count */}
                    <div className="text-sm text-gray-600">
                        Showing {paginatedTransactions.length} of {filteredTransactions.length} transactions
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                        {paginatedTransactions.length > 0 ? (
                            paginatedTransactions.map((t) => (
                                <TransactionCard
                                    key={t.id}
                                    type={t.type}
                                    imgUrl={t.imgUrl}
                                    desc={t.desc}
                                    object={t.object}
                                    date={t.date}
                                    doesLike={t.doesLike}
                                    href={`/transactions/${t.id}`}
                                />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-8 text-gray-500">
                                No transactions found matching the current filters.
                            </div>
                        )}
                    </div>
                    
                    {/* Pagination Section */}
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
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
                                    <option value={6}>6</option>
                                    <option value={9}>9</option>
                                    <option value={12}>12</option>
                                    <option value={15}>15</option>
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
            <Footer />
        </>
    )
}


import { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import { FilterData } from '@/lib/reit-types';

interface FilterPanelProps {
    isOpen: boolean;
    onClose: () => void;
    onApplyFilters: (filters: FilterData) => void;
}

const FilterPanel = ({ isOpen, onClose, onApplyFilters }: FilterPanelProps) => {
    const [filters, setFilters] = useState<FilterData>({
        search: '',
        reitType: 'All REIT Types',
        // marketCap: 'All Market Cap'
    });

    const reitTypes = ['All REIT Types', 'Hotel', 'Office', 'Diversified', 'Residential', 'Logistics', 'Retail', 'Healthcare'];
    // const marketCaps = ['All Market Cap', 'Small Cap', 'Mid Cap', 'Large Cap'];

    const handleApplyFilters = () => {
        onApplyFilters(filters);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
            <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Filter REITs</h3>
                    <button 
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <CloseIcon />
                    </button>
                </div>

                <div className="space-y-4">
                    {/* Search Input */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Search
                        </label>
                        <input
                            type="text"
                            placeholder="Search by name, ticker..."
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* REIT Type Dropdown */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            REIT Type
                        </label>
                        <select
                            value={filters.reitType}
                            onChange={(e) => setFilters({ ...filters, reitType: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            {reitTypes.map((reitType) => (
                                <option key={reitType} value={reitType}>
                                    {reitType}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Market Cap Dropdown */}
                    {/* <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Market Cap
                        </label>
                        <select
                            value={filters.marketCap}
                            onChange={(e) => setFilters({ ...filters, marketCap: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            {marketCaps.map((marketCap) => (
                                <option key={marketCap} value={marketCap}>
                                    {marketCap}
                                </option>
                            ))}
                        </select>
                    </div> */}
                </div>

                <div className="flex justify-end mt-6">
                    <button
                        onClick={handleApplyFilters}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                    >
                        <CheckIcon fontSize="small" />
                        Apply Filters
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterPanel;

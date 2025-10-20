import { useState } from 'react';
import TableChartIcon from '@mui/icons-material/TableChart';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import VisibilityIcon from '@mui/icons-material/Visibility';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import { REITData, ViewMode } from '@/lib/reit-types';

interface REITTableProps {
    reits: REITData[];
    viewMode: ViewMode;
    onViewModeChange: (mode: ViewMode) => void;
}

const REITTable = ({ reits, viewMode, onViewModeChange }: REITTableProps) => {
    const [sortField, setSortField] = useState<keyof REITData>('name');
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

    const handleSort = (field: keyof REITData) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const sortedREITs = [...reits].sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];
        
        if (typeof aValue === 'string' && typeof bValue === 'string') {
            return sortDirection === 'asc' 
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        }
        
        if (typeof aValue === 'number' && typeof bValue === 'number') {
            return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
        }
        
        return 0;
    });

    const getREITTypeColor = (reitType: string) => {
        const colors: { [key: string]: string } = {
            'Office': 'bg-blue-50 text-blue-700 border-blue-200',
            'Logistics': 'bg-purple-50 text-purple-700 border-purple-200',
            'Retail': 'bg-red-50 text-red-700 border-red-200',
            'Residential': 'bg-amber-50 text-amber-700 border-amber-200',
            'Hotel': 'bg-yellow-50 text-yellow-700 border-yellow-200',
            'Diversified': 'bg-indigo-50 text-indigo-700 border-indigo-200',
            'Healthcare': 'bg-green-50 text-green-700 border-green-200'
        };
        return colors[reitType] || 'bg-gray-50 text-gray-700 border-gray-200';
    };

    const formatCurrency = (value: string | number) => {
        if (typeof value === 'string') {
            return value;
        }
        return `¥${value.toLocaleString()}Bn`;
    };

    const formatPercentage = (value: number, showSign = false) => {
        const formatted = value.toFixed(2);
        if (showSign && value > 0) {
            return `+${formatted}%`;
        }
        return `${formatted}%`;
    };

    const getTrendIcon = (value: number) => {
        if (value > 0) {
            return <TrendingUpIcon className="w-4 h-4 text-green-600" />;
        } else if (value < 0) {
            return <TrendingDownIcon className="w-4 h-4 text-red-600" />;
        }
        return null;
    };

    const handleViewDetails = (reitId: string) => {
        // Navigate to REIT detail page
        window.location.href = `/reit-overview/${reitId}`;
    };

    return (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            {/* Professional Header */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 px-6 py-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="text-sm font-medium text-gray-700">
                            Showing {reits.length} REITs
                        </div>
                        <div className="text-xs text-gray-500 bg-white px-2 py-1 rounded border">
                            Real Estate Investment Trusts
                        </div>
                    </div>
                    <div className="flex bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
                        <button
                            onClick={() => onViewModeChange('table')}
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                                viewMode === 'table'
                                    ? 'bg-blue-600 text-white shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                            }`}
                        >
                            <TableChartIcon className="inline mr-1" fontSize="small" />
                            Table
                        </button>
                        <button
                            onClick={() => onViewModeChange('cards')}
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                                viewMode === 'cards'
                                    ? 'bg-blue-600 text-white shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                            }`}
                        >
                            <ViewModuleIcon className="inline mr-1" fontSize="small" />
                            Cards
                        </button>
                    </div>
                </div>
            </div>

            {/* Professional Table */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-[1400px]">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            {/* Basic Info */}
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('jrnId')}>
                                <div className="flex items-center gap-1">
                                    JRN ID
                                    {sortField === 'jrnId' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('tseId')}>
                                <div className="flex items-center gap-1">
                                    TSE ID
                                    {sortField === 'tseId' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('name')}>
                                <div className="flex items-center gap-1">
                                    REIT Name
                                    {sortField === 'name' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('reitType')}>
                                <div className="flex items-center gap-1">
                                    Type
                                    {sortField === 'reitType' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            
                            {/* Financial Metrics */}
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('marketCap')}>
                                <div className="flex items-center gap-1">
                                    Market Cap
                                    {sortField === 'marketCap' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('appraisalValue')}>
                                <div className="flex items-center gap-1">
                                    Appraisal Value
                                    {sortField === 'appraisalValue' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('appraisalVsBv')}>
                                <div className="flex items-center gap-1">
                                    Appraisal vs BV
                                    {sortField === 'appraisalVsBv' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('navRatio')}>
                                <div className="flex items-center gap-1">
                                    NAV Ratio
                                    {sortField === 'navRatio' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            
                            {/* Yield Metrics */}
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('dividendYield')}>
                                <div className="flex items-center gap-1">
                                    Dividend Yield
                                    {sortField === 'dividendYield' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('noiYield')}>
                                <div className="flex items-center gap-1">
                                    NOI Yield
                                    {sortField === 'noiYield' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            
                            {/* Property Metrics */}
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('numAssets')}>
                                <div className="flex items-center gap-1">
                                    Assets
                                    {sortField === 'numAssets' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('occupancy')}>
                                <div className="flex items-center gap-1">
                                    Occupancy
                                    {sortField === 'occupancy' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('buildingAge')}>
                                <div className="flex items-center gap-1">
                                    Age (Yr)
                                    {sortField === 'buildingAge' ? (
                                        sortDirection === 'asc' ? <KeyboardArrowUpIcon className="w-4 h-4" /> : <KeyboardArrowDownIcon className="w-4 h-4" />
                                    ) : <div className="w-4 h-4" />}
                                </div>
                            </th>
                            
                            {/* Actions */}
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {sortedREITs.map((reit, index) => (
                            <tr key={reit.id} className={`hover:bg-blue-50 transition-colors duration-150 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                                {/* Basic Info */}
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{reit.jrnId}</div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{reit.tseId}</div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-semibold text-gray-900 max-w-[200px] truncate" title={reit.name}>
                                        {reit.name}
                                    </div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${getREITTypeColor(reit.reitType)}`}>
                                        {reit.reitType}
                                    </span>
                                </td>
                                
                                {/* Financial Metrics */}
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-semibold text-gray-900">
                                        {formatCurrency(reit.marketCap)}
                                    </div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        {formatCurrency(reit.appraisalValue)}
                                    </div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className={`text-sm font-medium flex items-center gap-1 ${
                                        reit.appraisalVsBv > 0 ? 'text-green-600' : reit.appraisalVsBv < 0 ? 'text-red-600' : 'text-gray-900'
                                    }`}>
                                        {getTrendIcon(reit.appraisalVsBv)}
                                        {formatPercentage(reit.appraisalVsBv, true)}
                                    </div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        {reit.navRatio.toFixed(2)}
                                    </div>
                                </td>
                                
                                {/* Yield Metrics */}
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-semibold text-green-600">
                                        {reit.dividendYield}
                                    </div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        {reit.noiYield}
                                    </div>
                                </td>
                                
                                {/* Property Metrics */}
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        {reit.numAssets}
                                    </div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        {reit.occupancy.toFixed(1)}%
                                    </div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        {reit.buildingAge || '-'}
                                    </div>
                                </td>
                                
                                {/* Actions */}
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <button 
                                        onClick={() => handleViewDetails(reit.id)}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 hover:text-blue-700 transition-colors duration-150"
                                    >
                                        <VisibilityIcon fontSize="small" />
                                        View Details
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            {/* Professional Footer */}
            <div className="bg-gray-50 border-t border-gray-200 px-6 py-3">
                <div className="flex justify-between items-center text-sm text-gray-600">
                    <div className="flex items-center gap-4">
                        <span>Total: {reits.length} REITs</span>
                        <span className="text-gray-400">•</span>
                        <span>Data as of latest reporting period</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>Click column headers to sort</span>
                        <span className="text-gray-400">•</span>
                        <span>Hover for details</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default REITTable;

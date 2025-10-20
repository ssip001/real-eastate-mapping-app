"use client";

import { useState } from 'react';
import { MapFilters, PropertyData, PropertyType } from '@/lib/map-types';
import { getPropertyTypeColor } from '@/lib/map-mockup-data';

interface FilterPanelProps {
  filters: MapFilters;
  onFilterChange: (filters: MapFilters) => void;
  onReset: () => void;
}

const years = Array.from({ length: 30 }, (_, i) => 2024 - i);

export default function FilterPanel({ filters, onFilterChange, onReset }: FilterPanelProps) {
  const [localFilters, setLocalFilters] = useState<MapFilters>(filters);
  const [filterErrors, setFilterErrors] = useState<Record<keyof MapFilters, string | null>>({
    searchQuery: null,
    propertyTypes: null,
    yearBuiltMin: null,
    yearBuiltMax: null,
    nraMin: null,
    nraMax: null,
    acquisitionPriceMin: null,
    acquisitionPriceMax: null,
    acquisitionPricePerTsuboMin: null,
    acquisitionPricePerTsuboMax: null,
    acquisitionNoiYieldMin: null,
    acquisitionNoiYieldMax: null,
    appraisalValueMin: null,
    appraisalValueMax: null,
    appraisalValuePerTsuboMin: null,
    appraisalValuePerTsuboMax: null,
    appraisalNoiYieldMin: null,
    appraisalNoiYieldMax: null,
  });


  const validateMinMax = (minField: keyof MapFilters, maxField: keyof MapFilters, minValue: number | null, maxValue: number | null) => {
    // If both min and max are filled and min is greater than max, return error
    if (minValue !== null && maxValue !== null && minValue > maxValue) {
      return `${minField} cannot be greater than ${maxField}`;
    }
    return null; // No error
  };



  const handleInputChange = (field: keyof MapFilters, value: string | number | null) => {
    const newValue = value === null ? null : Math.abs(Number(value));  // Convert to positive value

    const newFilters = { ...localFilters, [field]: newValue };

    // Set the error message for the field
    let errorMessage: string | null = null;

    if (field === 'yearBuiltMin' || field === 'yearBuiltMax') {
      errorMessage = validateMinMax('yearBuiltMin', 'yearBuiltMax', newFilters.yearBuiltMin, newFilters.yearBuiltMax);
    } else if (field === 'nraMin' || field === 'nraMax') {
      errorMessage = validateMinMax('nraMin', 'nraMax', newFilters.nraMin, newFilters.nraMax);
    } else if (field === 'acquisitionPriceMin' || field === 'acquisitionPriceMax') {
      errorMessage = validateMinMax('acquisitionPriceMin', 'acquisitionPriceMax', newFilters.acquisitionPriceMin, newFilters.acquisitionPriceMax);
    } else if (field === 'appraisalValueMin' || field === 'appraisalValueMax') {
      errorMessage = validateMinMax('appraisalValueMin', 'appraisalValueMax', newFilters.appraisalValueMin, newFilters.appraisalValueMax);
    } else if (field === 'acquisitionNoiYieldMin' || field === 'acquisitionNoiYieldMax') {
      errorMessage = validateMinMax('acquisitionNoiYieldMin', 'acquisitionNoiYieldMax', newFilters.acquisitionNoiYieldMin, newFilters.acquisitionNoiYieldMax);
    } else if (field === 'appraisalValuePerTsuboMin' || field === 'appraisalValuePerTsuboMax') {
      errorMessage = validateMinMax('appraisalValuePerTsuboMin', 'appraisalValuePerTsuboMax', newFilters.appraisalValuePerTsuboMin, newFilters.appraisalValuePerTsuboMax);
    } else if (field === 'appraisalNoiYieldMin' || field === 'appraisalNoiYieldMax') {
      errorMessage = validateMinMax('appraisalNoiYieldMin', 'appraisalNoiYieldMax', newFilters.appraisalNoiYieldMin, newFilters.appraisalNoiYieldMax);
    }

    // If error is present, set it in filterErrors, otherwise clear the error
    if (errorMessage) {
      setFilterErrors({ ...filterErrors, [field]: errorMessage });
    } else {
      setFilterErrors({ ...filterErrors, [field]: null });
    }

    setLocalFilters(newFilters);
  };

  const handlePropertyTypeChange = (type: PropertyType, checked: boolean) => {
    const newTypes = checked
      ? [...localFilters.propertyTypes, type]
      : localFilters.propertyTypes.filter(t => t !== type);
    setLocalFilters({ ...localFilters, propertyTypes: newTypes });
  };

  const handleApply = () => {
    onFilterChange(localFilters);
  };

  const handleReset = () => {
    setLocalFilters({
      searchQuery: '',
      propertyTypes: [],
      yearBuiltMin: null,      // reset added
      yearBuiltMax: null,      // reset added
      nraMin: null,
      nraMax: null,            // reset added
      acquisitionPriceMin: null,
      acquisitionPriceMax: null,
      acquisitionPricePerTsuboMin: null,
      acquisitionPricePerTsuboMax: null,
      acquisitionNoiYieldMin: null,
      acquisitionNoiYieldMax: null,
      appraisalValueMin: null,
      appraisalValueMax: null,
      appraisalValuePerTsuboMin: null,
      appraisalValuePerTsuboMax: null,
      appraisalNoiYieldMin: null,
      appraisalNoiYieldMax: null,
    });
    onReset();
  };


  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Search */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
        <input
          type="text"
          placeholder="Q Search properties or REITs..."
          value={localFilters.searchQuery}
          onChange={(e) => handleInputChange('searchQuery', e.target.value)}
          className="w-full text-[#374151] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
      </div>

      {/* Property Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
        <div className="flex flex-wrap gap-2">
          {(["Office", "Residential", "Logistics", "Hotel", "Retail", "Other"] as PropertyData['type'][]).map((propertyType) => {
            const isSelected = localFilters.propertyTypes.includes(propertyType);
            return (
              <button
                key={propertyType}
                type="button"
                onClick={() => handlePropertyTypeChange(propertyType, !isSelected)}
                className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium transition-colors hover:cursor-pointer whitespace-nowrap ${isSelected ? "ring-2 ring-offset-1" : "opacity-70 hover:opacity-90"
                  }`}
                style={{ backgroundColor: getPropertyTypeColor(propertyType), color: "#fff" }}
              >
                {/* Building icon */}
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z"
                    clipRule="evenodd"
                  />
                </svg>
                {propertyType}
              </button>
            );
          })}
        </div>
      </div>


      {/* Year Built */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Year Built</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="relative">
            <select
              value={localFilters.yearBuiltMin || ''}
              onChange={(e) => handleInputChange('yearBuiltMin', e.target.value ? parseInt(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            >
              <option value="">Min</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <span className="absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">year</span>
          </div>

          <div className="relative">
            <select
              value={localFilters.yearBuiltMax || ''}
              onChange={(e) => handleInputChange('yearBuiltMax', e.target.value ? parseInt(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            >
              <option value="">Max</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <span className="absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">year</span>
          </div>
        </div>

        {filterErrors.yearBuiltMin || filterErrors.yearBuiltMax ? (
          <p className="text-sm text-red-600 mt-2">
            {filterErrors.yearBuiltMin || filterErrors.yearBuiltMax}
          </p>
        ) : null}
      </div>



      {/* NRA */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">NRA (tsubo)</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="relative">
            <input
              type="number"
              placeholder="Min"
              value={localFilters.nraMin || ''}
              onChange={(e) =>
                handleInputChange(
                  'nraMin',
                  e.target.value ? parseFloat(e.target.value) : null
                )
              }
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">tsubo</span>
          </div>
          <div className="relative">
            <input
              type="number"
              placeholder="Max"
              value={localFilters.nraMax || ''}
              onChange={(e) =>
                handleInputChange(
                  'nraMax',
                  e.target.value ? parseFloat(e.target.value) : null
                )
              }
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">tsubo</span>
          </div>
        </div>

        {filterErrors.nraMin || filterErrors.nraMax ? (
          <p className="text-sm text-red-600 mt-2">{filterErrors.nraMin || filterErrors.nraMax}</p>
        ) : null}
      </div>


      {/* Acquisition Price */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Acquisition Price (Total)</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="relative">
            <input
              type="number"
              placeholder="Min"
              value={localFilters.acquisitionPriceMin || ''}
              onChange={(e) => handleInputChange('acquisitionPriceMin', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">¥</span>
          </div>
          <div className="relative">
            <input
              type="number"
              placeholder="Max"
              value={localFilters.acquisitionPriceMax || ''}
              onChange={(e) => handleInputChange('acquisitionPriceMax', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">¥</span>
          </div>
        </div>
        {filterErrors.acquisitionPriceMin || filterErrors.acquisitionPriceMax ? (
          <p className="text-sm text-red-600 mt-2">{filterErrors.acquisitionPriceMin || filterErrors.acquisitionPriceMax}</p>
        ) : null}
      </div>

      {/* Acquisition Price per tsubo */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Acquisition Price (per tsubo)</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="relative">
            <input
              type="number"
              placeholder="Min"
              value={localFilters.acquisitionPricePerTsuboMin || ''}
              onChange={(e) => handleInputChange('acquisitionPricePerTsuboMin', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">¥</span>
          </div>
          <div className="relative">
            <input
              type="number"
              placeholder="Max"
              value={localFilters.acquisitionPricePerTsuboMax || ''}
              onChange={(e) => handleInputChange('acquisitionPricePerTsuboMax', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">¥</span>
          </div>
        </div>
        {filterErrors.acquisitionPricePerTsuboMin || filterErrors.acquisitionPricePerTsuboMax ? (
          <p className="text-sm text-red-600 mt-2">{filterErrors.acquisitionPricePerTsuboMin || filterErrors.acquisitionPricePerTsuboMax}</p>
        ) : null}
      </div>

      {/* Acquisition NOI Yield (%) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Acquisition NOI Yield (%)</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="relative">
            <input
              type="number"
              placeholder="Min"
              value={localFilters.acquisitionNoiYieldMin || ''}
              onChange={(e) => handleInputChange('acquisitionNoiYieldMin', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">%</span>
          </div>
          <div className="relative">
            <input
              type="number"
              placeholder="Max"
              value={localFilters.acquisitionNoiYieldMax || ''}
              onChange={(e) => handleInputChange('acquisitionNoiYieldMax', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">%</span>
          </div>
        </div>
        {filterErrors.acquisitionNoiYieldMin || filterErrors.acquisitionNoiYieldMax ? (
          <p className="text-sm text-red-600 mt-2">{filterErrors.acquisitionNoiYieldMin || filterErrors.acquisitionNoiYieldMax}</p>
        ) : null}
      </div>

      
      {/* Appraisal NOI Yield (%) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Appraisal NOI Yield (%)</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="relative">
            <input
              type="number"
              placeholder="Min"
              value={localFilters.appraisalNoiYieldMin || ''}
              onChange={(e) => handleInputChange('appraisalNoiYieldMin', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">%</span>
          </div>
          <div className="relative">
            <input
              type="number"
              placeholder="Max"
              value={localFilters.appraisalNoiYieldMax || ''}
              onChange={(e) => handleInputChange('appraisalNoiYieldMax', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">%</span>
          </div>
        </div>
        {filterErrors.appraisalNoiYieldMin || filterErrors.appraisalNoiYieldMax ? (
          <p className="text-sm text-red-600 mt-2">{filterErrors.appraisalNoiYieldMin || filterErrors.appraisalNoiYieldMax}</p>
        ) : null}
      </div>

      {/* Appraisal Value */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Appraisal Price (Total)</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="relative">
            <input
              type="number"
              placeholder="Min"
              value={localFilters.appraisalValueMin || ''}
              onChange={(e) => handleInputChange('appraisalValueMin', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">¥</span>
          </div>
          <div className="relative">
            <input
              type="number"
              placeholder="Max"
              value={localFilters.appraisalValueMax || ''}
              onChange={(e) => handleInputChange('appraisalValueMax', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">¥</span>
          </div>
        </div>
        {filterErrors.appraisalValueMin || filterErrors.appraisalValueMax ? (
          <p className="text-sm text-red-600 mt-2">{filterErrors.appraisalValueMin || filterErrors.appraisalValueMax}</p>
        ) : null}
      </div>

      {/* Appraisal Value per tsubo */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Appraisal Price (per tsubo)</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="relative">
            <input
              type="number"
              placeholder="Min"
              value={localFilters.appraisalValuePerTsuboMin || ''}
              onChange={(e) => handleInputChange('appraisalValuePerTsuboMin', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">¥</span>
          </div>
          <div className="relative">
            <input
              type="number"
              placeholder="Max"
              value={localFilters.appraisalValuePerTsuboMax || ''}
              onChange={(e) => handleInputChange('appraisalValuePerTsuboMax', e.target.value ? parseFloat(e.target.value) : null)}
              className="text-[#374151] px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">¥</span>
          </div>
        </div>
        {filterErrors.appraisalValuePerTsuboMin || filterErrors.appraisalValuePerTsuboMax ? (
          <p className="text-sm text-red-600 mt-2">{filterErrors.appraisalValuePerTsuboMin || filterErrors.appraisalValuePerTsuboMax}</p>
        ) : null}
      </div>


      {/* Action Buttons */}
      <div className="flex gap-2 sm:gap-3 pt-4 border-t border-gray-200">
        <button
          onClick={handleReset}
          className="flex-1 px-3 sm:px-4 py-2 text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors text-sm font-medium"
        >
          Reset All
        </button>
        <button
          onClick={handleApply}
          className="flex-1 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium hover:cursor-pointer"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}

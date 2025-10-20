"use client";

import { useState } from 'react';
import { PropertyData, MapFilters } from '@/lib/map-types';
import { completeMockProperties } from '@/lib/map-mockup-data';
import FilterPanel from './FilterPanel';
import PropertyList from './PropertyList';

interface MapSidebarProps {
  isOpen: boolean;
  activeTab: 'filters' | 'list';
  onTabChange: (tab: 'filters' | 'list') => void;
  selectedProperty: PropertyData | null;
  onPropertySelect: (property: PropertyData) => void;
  onViewDetails: (propertyId: string) => void;
  onClose?: () => void;
  onFilteredPropertiesChange?: (properties: PropertyData[]) => void; // Add callback for filtered properties
}

export default function MapSidebar({
  isOpen,
  activeTab,
  onTabChange,
  selectedProperty,
  onPropertySelect,
  onViewDetails,
  onClose,
  onFilteredPropertiesChange
}: MapSidebarProps) {
  const [filters, setFilters] = useState<MapFilters>({
    searchQuery: '',
    propertyTypes: [],
    yearBuiltMin: null,
    yearBuiltMax: null,
    nraMin: null,
    nraMax: null,
    acquisitionPriceMin: null,
    acquisitionPriceMax: null,
    acquisitionPricePerTsuboMin: null,
    acquisitionPricePerTsuboMax: null,
    appraisalValueMin: null,
    appraisalValueMax: null,
    appraisalValuePerTsuboMin: null,
    appraisalValuePerTsuboMax: null,
    acquisitionNoiYieldMin: null,
    acquisitionNoiYieldMax: null,
    appraisalNoiYieldMin: null,
    appraisalNoiYieldMax: null,
  });

  const [filteredProperties, setFilteredProperties] = useState<PropertyData[]>(completeMockProperties);

  const handleFilterChange = (newFilters: MapFilters) => {
    setFilters(newFilters);
    // Apply filters to properties
    let filtered = completeMockProperties;

    if (newFilters.searchQuery) {
      filtered = filtered.filter(prop =>
        prop.name.toLowerCase().includes(newFilters.searchQuery.toLowerCase()) ||
        prop.reitName.toLowerCase().includes(newFilters.searchQuery.toLowerCase())
      );
    }

    if (newFilters.propertyTypes.length > 0) {
      filtered = filtered.filter(prop => newFilters.propertyTypes.includes(prop.type));
    }

    if (newFilters.yearBuiltMin) {
      filtered = filtered.filter(prop => prop.yearBuilt >= newFilters.yearBuiltMin!);
    }

    if (newFilters.yearBuiltMax) {
      filtered = filtered.filter(prop => prop.yearBuilt <= newFilters.yearBuiltMax!);
    }

    if (newFilters.nraMin) {
      filtered = filtered.filter(prop => prop.nra >= newFilters.nraMin!);
    }

    if (newFilters.nraMax) {
      filtered = filtered.filter(prop => prop.nra <= newFilters.nraMax!);
    }

    if (newFilters.acquisitionPriceMin) {
      filtered = filtered.filter(prop => prop.acquisitionPrice >= newFilters.acquisitionPriceMin!);
    }

    if (newFilters.acquisitionPriceMax) {
      filtered = filtered.filter(prop => prop.acquisitionPrice <= newFilters.acquisitionPriceMax!);
    }

    if (newFilters.acquisitionPricePerTsuboMin) {
      filtered = filtered.filter(prop => prop.acquisitionPricePerTsubo >= newFilters.acquisitionPricePerTsuboMin!);
    }

    if (newFilters.acquisitionPricePerTsuboMax) {
      filtered = filtered.filter(prop => prop.acquisitionPricePerTsubo <= newFilters.acquisitionPricePerTsuboMax!);
    }

    if (newFilters.appraisalValueMin) {
      filtered = filtered.filter(prop => prop.appraisalValue >= newFilters.appraisalValueMin!);
    }

    if (newFilters.appraisalValueMax) {
      filtered = filtered.filter(prop => prop.appraisalValue <= newFilters.appraisalValueMax!);
    }

    if (newFilters.appraisalValuePerTsuboMin) {
      filtered = filtered.filter(prop => prop.appraisalValuePerTsubo >= newFilters.appraisalValuePerTsuboMin!);
    }

    if (newFilters.appraisalValuePerTsuboMax) {
      filtered = filtered.filter(prop => prop.appraisalValuePerTsubo <= newFilters.appraisalValuePerTsuboMax!);
    }

    if (newFilters.acquisitionNoiYieldMin) {
      filtered = filtered.filter(prop => prop.noiYield >= newFilters.acquisitionNoiYieldMin!);
    }

    if (newFilters.acquisitionNoiYieldMax) {
      filtered = filtered.filter(prop => prop.noiYield <= newFilters.acquisitionNoiYieldMax!);
    }

    if (newFilters.appraisalNoiYieldMin) {
      filtered = filtered.filter(prop => prop.noiYield >= newFilters.appraisalNoiYieldMin!);
    }

    if (newFilters.appraisalNoiYieldMax) {
      filtered = filtered.filter(prop => prop.noiYield <= newFilters.appraisalNoiYieldMax!);
    }

    setFilteredProperties(filtered);
    
    // Notify parent component about filtered properties
    if (onFilteredPropertiesChange) {
      onFilteredPropertiesChange(filtered);
    }
  };

  const resetFilters = () => {
    const defaultFilters: MapFilters = {
      searchQuery: '',
      propertyTypes: [],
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
    };
    setFilters(defaultFilters);
    setFilteredProperties(completeMockProperties);
    
    // Notify parent component about reset filtered properties
    if (onFilteredPropertiesChange) {
      onFilteredPropertiesChange(completeMockProperties);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="w-full lg:w-96 bg-white border-r border-gray-200 flex flex-col h-full max-h-screen lg:max-h-full">
      {/* Header */}
      <div className="p-4 lg:p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg lg:text-xl font-bold text-gray-900 mb-1 lg:mb-2">REIT Property Explorer</h1>
            <p className="text-sm text-gray-600">Filter and analyze properties across Japan</p>
          </div>
          {/* Mobile close button */}
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Close sidebar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => onTabChange('filters')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${activeTab === 'filters'
              ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
        >
          <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
          </svg>
          Filters
        </button>
        <button
          onClick={() => onTabChange('list')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${activeTab === 'list'
              ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
        >
          <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          List
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {activeTab === 'filters' ? (
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={resetFilters}
          />
        ) : (
          <PropertyList
            properties={filteredProperties}
            selectedProperty={selectedProperty}
            onPropertySelect={onPropertySelect}
            onViewDetails={onViewDetails}
          />
        )}
      </div>
    </div>
  );
}

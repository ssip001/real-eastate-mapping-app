"use client";

import { useEffect, useRef, useState } from 'react';
import { PropertyData } from '@/lib/map-types';
import { getPropertyTypeColor } from '@/lib/map-mockup-data';
import { formatNRA } from '@/lib/format-utils';

interface PropertyListProps {
  properties: PropertyData[];
  selectedProperty: PropertyData | null;
  onPropertySelect: (property: PropertyData) => void;
  onViewDetails: (propertyId: string) => void;
}

export default function PropertyList({ properties, selectedProperty, onPropertySelect, onViewDetails }: PropertyListProps) {
  const selectedPropertyRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Auto-scroll to selected property when it changes
  useEffect(() => {
    if (selectedProperty && selectedPropertyRef.current) {
      // Add a small delay to ensure the DOM is updated
      setTimeout(() => {
        selectedPropertyRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'nearest'
        });
      }, 100);
    }
  }, [selectedProperty]);


  return (
    <div className="p-4 sm:p-6">
      {/* Header Info */}
      <div className="flex items-center justify-between mb-4 text-center sm:text-left">
        <span className="text-sm text-gray-600">{properties.length} Properties</span>
        <select className="text-sm text-gray-600 border-none bg-transparent focus:outline-none hidden sm:block">
          <option>All property types</option>
        </select>
        <div className="flex gap-1 justify-center sm:justify-end">
          <button
            onClick={() => setViewMode('list')}
            className={`p-1 rounded transition-colors ${viewMode === 'list'
              ? 'bg-blue-100 text-blue-600'
              : 'text-gray-400 hover:bg-gray-100'
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1 rounded transition-colors ${viewMode === 'grid'
              ? 'bg-blue-100 text-blue-600'
              : 'text-gray-400 hover:bg-gray-100'
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Property List */}
      {viewMode === 'list' ? (
        // List View - matches the design in the image
        <div className="space-y-0 pb-6">
          {properties.map((property) => (
            <div
              key={property.id}
              ref={selectedProperty?.id === property.id ? selectedPropertyRef : null}
              onClick={() => onPropertySelect(property)}
              className={`p-3 border-b border-gray-200 cursor-pointer transition-colors hover:bg-gray-50 ${selectedProperty?.id === property.id ? 'bg-blue-100 border-l-4 border-l-blue-500' : 'bg-white'
                }`}
            >
              <div className="flex flex-col items-center justify-between">
                <div className='flex justify-between w-full'>
                  <div
                    className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-white"
                    style={{ backgroundColor: getPropertyTypeColor(property.type) }}
                  >
                    {/* Building icon */}
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                    </svg>
                    {property.type}
                  </div>
                  <div className="flex items-center gap-2">

                    <span className="text-sm text-gray-400">{property.id}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-1 w-full mt-1">
                  {/* Property Info */}
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-base">{property.name}</h3>
                    <p className="text-sm text-gray-600">{property.reitName}</p>
                    <div className='flex justify-between items-center'>
                      <p className="text-sm text-gray-500">{formatNRA(property.nra)}</p>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-blue-600">{property.noiYield}%</p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewDetails(property.id);
                      }}
                      className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Grid/Card View - current card layout
        <div className="space-y-2 pb-6">
          {properties.map((property) => (
            <div
              key={property.id}
              ref={selectedProperty?.id === property.id ? selectedPropertyRef : null}
              onClick={() => onPropertySelect(property)}
              className={`p-3 rounded-lg border cursor-pointer transition-colors text-center sm:text-left ${selectedProperty?.id === property.id
                ? 'bg-blue-100 border-blue-400 border-2 shadow-md'
                : 'bg-white border-gray-200 hover:bg-gray-50'
                }`}
            >
              <div className="flex items-start justify-between mb-1 sm:flex-row flex-col gap-2">
                <div className="flex items-center gap-2 justify-between w-full sm:justify-between">
                  <div
                    className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-white"
                    style={{ backgroundColor: getPropertyTypeColor(property.type) }}
                  >
                    {/* Building icon */}
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                    </svg>
                    {property.type}
                  </div>
                  <div className="flex items-center gap-2">

                    <span className="text-xs text-gray-400">#{property.id}</span>
                  </div>
                </div>
              </div>

              <h3 className="font-semibold text-gray-900 mb-1">{property.name}</h3>
              <p className="text-sm text-gray-600 mb-1">{property.reitName}</p>

              <div className="flex items-center justify-between sm:flex-row flex-col gap-2">
                <span className="text-sm text-gray-500">{formatNRA(property.nra)}</span>
                <span className="text-sm font-semibold text-blue-600">{property.noiYield}%</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onViewDetails(property.id);
                }}
                className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
              >
                View Details →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

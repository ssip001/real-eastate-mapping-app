"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../components/Header';
import MapSidebar from '../components/map/MapSidebar';
import MapInterface from '../components/map/MapInterface';
import { PropertyData } from '@/lib/map-types';
import { completeMockProperties } from '@/lib/map-mockup-data';

export default function MapPage() {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Start closed on mobile
  const [selectedProperty, setSelectedProperty] = useState<PropertyData | null>(null);
  const [activeTab, setActiveTab] = useState<'filters' | 'list'>('filters');
  const [filteredProperties, setFilteredProperties] = useState<PropertyData[]>(completeMockProperties);

  // Set initial sidebar state based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) { // lg breakpoint
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };

    // Set initial state
    handleResize();

    // Listen for resize events
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handlePropertyClick = (property: PropertyData) => {
    setSelectedProperty(property);
    if (!isSidebarOpen) {
      setIsSidebarOpen(true);
    }
    setActiveTab('list');
  };

  const handlePropertySelect = (property: PropertyData) => {
    setSelectedProperty(property);
    if (!isSidebarOpen) {
      setIsSidebarOpen(true);
    }
    setActiveTab('list');
  };

  const handleViewDetails = (propertyId: string) => {
    router.push(`/properties/${propertyId}`);
  };

  const handleFilteredPropertiesChange = (properties: PropertyData[]) => {
    setFilteredProperties(properties);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header isAuthenticated={true} activateTab="Map" />
      
      <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)]">
        {/* Sidebar - Mobile: Full width overlay, Desktop: Side panel */}
        <div className={`${isSidebarOpen ? 'block' : 'hidden'} lg:block ${isSidebarOpen ? 'fixed lg:relative inset-0 lg:inset-auto z-50 lg:z-auto' : ''}`}>
          <MapSidebar 
            isOpen={isSidebarOpen}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            selectedProperty={selectedProperty}
            onPropertySelect={handlePropertySelect}
            onViewDetails={handleViewDetails}
            onClose={() => setIsSidebarOpen(false)}
            onFilteredPropertiesChange={handleFilteredPropertiesChange}
          />
        </div>
        
        {/* Main Map Area */}
        <div className="flex-1 relative w-full h-full min-h-[400px] lg:min-h-0">
          {/* Toggle Sidebar Button */}
          <button
            onClick={toggleSidebar}
            className="absolute top-4 left-4 z-10 bg-white p-2 rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
            aria-label="Toggle sidebar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          {/* Mobile overlay when sidebar is open */}
          {isSidebarOpen && (
            <div 
              className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}
          
          <MapInterface 
            onPropertyClick={handlePropertyClick}
            selectedProperty={selectedProperty}
            filteredProperties={filteredProperties}
          />
        </div>
      </div>
    </div>
  );
}

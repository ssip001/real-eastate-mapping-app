"use client";

import { useEffect, useState, useCallback } from 'react';
import { PropertyData } from '@/lib/map-types';
import { getPropertyTypeColor } from '@/lib/map-mockup-data';
import { GoogleMap } from '@/lib/google-maps-types';
import { formatCurrency, formatNRA } from '@/lib/format-utils';

interface PropertyModalProps {
  property: PropertyData;
  onViewDetails: (propertyId: string) => void;
  markerLatLng?: { lat: number; lng: number };
  mapInstance?: GoogleMap | null;
  mapRef?: React.RefObject<HTMLDivElement | null>;
}

export default function PropertyModal({ property, onViewDetails, markerLatLng, mapInstance, mapRef }: PropertyModalProps) {
  const [markerPosition, setMarkerPosition] = useState<{ x: number; y: number } | null>(null);
  const [isCalculatingPosition, setIsCalculatingPosition] = useState(true);

  console.log("MarkerPosition => ", markerPosition);


  // Function to calculate marker position in screen coordinates
  const calculateMarkerPosition = useCallback(() => {
    if (!markerLatLng || !mapInstance || !mapRef?.current) {
      console.log('Missing dependencies for marker position calculation:', {
        markerLatLng: !!markerLatLng,
        mapInstance: !!mapInstance,
        mapRef: !!mapRef?.current
      });
      setIsCalculatingPosition(false);
      return;
    }

    // Check if map is properly sized and ready
    const mapRect = mapRef.current.getBoundingClientRect();
    if (mapRect.width === 0 || mapRect.height === 0) {
      console.log('Map not properly sized yet, retrying...');
      setTimeout(() => calculateMarkerPosition(), 100);
      return;
    }

    try {
      const latLng = new window.google.maps.LatLng(markerLatLng.lat, markerLatLng.lng);
      
      // Use a simpler approach with OverlayView but with better timing
      const overlay = new window.google.maps.OverlayView();
      overlay.onAdd = () => {};
      overlay.draw = () => {};
      overlay.onRemove = () => {};
      overlay.setMap(mapInstance);
      
      // Wait for the overlay to be ready and get projection
      const getPosition = () => {
        const projection = overlay.getProjection();
        if (projection) {
          const pixelPosition = projection.fromLatLngToContainerPixel(latLng);
          if (pixelPosition) {
            const viewportX = mapRect.left + pixelPosition.x;
            const viewportY = mapRect.top + pixelPosition.y;
            
            console.log('Calculating marker position:', {
              latLng: { lat: markerLatLng.lat, lng: markerLatLng.lng },
              pixelPosition: { x: pixelPosition.x, y: pixelPosition.y },
              mapRect: { left: mapRect.left, top: mapRect.top, width: mapRect.width, height: mapRect.height },
              viewportPosition: { x: viewportX, y: viewportY }
            });
            
            setMarkerPosition({ x: viewportX, y: viewportY });
            setIsCalculatingPosition(false);
            
            // Clean up overlay
            overlay.setMap(null);
          } else {
            console.log('Failed to get pixel position, retrying...');
            setTimeout(() => calculateMarkerPosition(), 100);
          }
        } else {
          console.log('Projection not ready, retrying...');
          setTimeout(() => calculateMarkerPosition(), 100);
        }
      };
      
      // Use requestAnimationFrame to ensure the overlay is ready
      requestAnimationFrame(() => {
        requestAnimationFrame(getPosition);
      });
      
    } catch (error) {
      console.error('Failed to calculate marker position:', error);
      setIsCalculatingPosition(false);
    }
  }, [markerLatLng, mapInstance, mapRef]);

  // Calculate marker position on mount and when dependencies change
  useEffect(() => {
    setIsCalculatingPosition(true);
    setMarkerPosition(null); // Reset position to prevent showing at wrong location
    
    // Add a longer delay to ensure the map is fully rendered and ready
    const timer = setTimeout(() => {
      calculateMarkerPosition();
    }, 200); // Increased delay to ensure map is fully ready
    
    // Fallback timeout to stop calculating state even if position calculation fails
    const fallbackTimer = setTimeout(() => {
      setIsCalculatingPosition(false);
    }, 2000); // Increased fallback timeout
    
    return () => {
      clearTimeout(timer);
      clearTimeout(fallbackTimer);
    };
  }, [markerLatLng, mapInstance, calculateMarkerPosition]);

  // Listen for map changes (zoom, pan) to update marker position
  useEffect(() => {
    if (!mapInstance) return;

    const updatePosition = () => {
      calculateMarkerPosition();
    };

    // Add listeners for map changes
    const zoomListener = mapInstance.addListener('zoom_changed', updatePosition);
    const centerListener = mapInstance.addListener('center_changed', updatePosition);
    const boundsListener = mapInstance.addListener('bounds_changed', updatePosition);

    // Cleanup listeners
    return () => {
      window.google.maps.event.removeListener(zoomListener);
      window.google.maps.event.removeListener(centerListener);
      window.google.maps.event.removeListener(boundsListener);
    };
  }, [mapInstance, markerLatLng, calculateMarkerPosition]);

  // Calculate modal position - above the marker
  const modalStyle = markerPosition ? {
    position: 'fixed' as const,
    left: `${markerPosition.x}px`,
    top: `${Math.max(10, markerPosition.y - 330)}px`, // Position well above marker, but ensure it's not off-screen
    transform: 'translateX(-50%)', // Center horizontally on marker
    zIndex: 1000,
    opacity: 1,
    transition: 'opacity 0.2s ease-in-out'
  } : {
    // Fallback positioning if marker position is not available
    position: 'fixed' as const,
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 1000,
    opacity: 0
  };

  console.log("ModalStyle => ", modalStyle);

  // Don't render modal until position is calculated
  if (isCalculatingPosition || !markerPosition) {
    return (
      <div className="fixed inset-0 pointer-events-none z-50">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="bg-white rounded-lg shadow-xl p-4 pointer-events-auto">
            <div className="text-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-2"></div>
              <p className="text-xs text-gray-600">Positioning...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <div 
        className="bg-white rounded-lg shadow-xl w-full pointer-events-auto relative"
        style={modalStyle}
      >
        {/* Pointer/Tail */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white shadow-sm"></div>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3">
          {/* Property Type Tag */}
          <div 
            className="flex items-center gap-2 px-3 rounded-full text-xs font-medium text-white"
            style={{ backgroundColor: getPropertyTypeColor(property.type) }}
          >
            {/* Stack icon */}
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
            {property.type}
          </div>
          
          {/* Property ID */}
          <span className="text-sm text-gray-500 font-medium">{property.id}</span>
        </div>

        {/* Content */}
        <div className="px-4 pb-3">
          {/* Property Name */}
          <h3 className="text-lg font-bold text-gray-900 mb-1">{property.name}</h3>
          
          {/* REIT Name */}
          <p className="text-sm font-semibold text-gray-700 mb-4">{property.reitName}</p>
          
          {/* Property Metrics */}
          <div className="space-y-2">
            <div className="flex justify-between gap-2">
              <span className="text-sm text-gray-500">Year Built:</span>
              <span className="text-sm font-medium text-gray-900">{property.yearBuilt}</span>
            </div>
            
            <div className="flex justify-between gap-2">
              <span className="text-sm text-gray-500">NRA (tsubo):</span>
              <span className="text-sm font-medium text-gray-900">{formatNRA(property.nra)}</span>
            </div>

            <div className="flex justify-between gap-2">
              <span className="text-sm text-gray-500">Appraisal Price (Total):</span>
              <span className="text-sm font-medium text-gray-900">{formatCurrency(property.appraisalValue)}</span>
            </div>
            
            <div className="flex justify-between gap-2">
              <span className="text-sm text-gray-500">Price per NRA (tsubo):</span>
              <span className="text-sm font-medium text-gray-900">{formatCurrency(property.acquisitionPricePerTsubo)}</span>
            </div>
            
            
            
            <div className="flex justify-between gap-2">
              <span className="text-sm text-gray-500">Appraisal NOI Yield:</span>
              <span className="text-sm font-medium text-gray-900">{property.noiYield}%</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 pb-4">
          <button
            onClick={() => onViewDetails(property.id)}
            className="w-full text-center text-blue-600 hover:text-blue-700 hover:underline font-medium text-sm"
          >
            View Asset Details →
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, useCallback } from 'react';
import { GOOGLE_MAPS_CONFIG } from '@/lib/google-maps-config';
import { GoogleMap, GoogleMarker } from '@/lib/google-maps-types';

interface TransactionMapComponentProps {
  address: string;
  propertyName: string;
  className?: string;
}



export default function TransactionMapComponent({ address, propertyName, className = "" }: TransactionMapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<GoogleMap | null>(null);
  const markerRef = useRef<GoogleMarker | null>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [geocodingError, setGeocodingError] = useState<string | null>(null);

  // Geocode address and create map
  const geocodeAndCreateMap = useCallback(() => {
    if (!window.google || !window.google.maps || !mapRef.current) return;

    setIsGeocoding(true);
    setGeocodingError(null);

    const geocoder = new window.google.maps.Geocoder();
    
    geocoder.geocode({ address: address }, (results, status) => {
      setIsGeocoding(false);
      
      if (status === 'OK' && results && results[0]) {
        const location = results[0].geometry.location;
        const lat = location.lat();
        const lng = location.lng();

        // Create map
        const map = new window.google.maps.Map(mapRef.current!, {
          center: { lat, lng },
          zoom: 16,
          styles: GOOGLE_MAPS_CONFIG.MAP_STYLES,
          mapTypeId: window.google.maps.MapTypeId.ROADMAP,
          disableDefaultUI: false,
          zoomControl: true,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          gestureHandling: 'cooperative'
        });

        mapInstanceRef.current = map;

        // Create marker
        const marker = new window.google.maps.Marker({
          position: { lat, lng },
          map: map,
          title: propertyName,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 12,
            fillColor: '#2563EB',
            fillOpacity: 1,
            strokeColor: '#FFFFFF',
            strokeWeight: 3
          },
          animation: window.google.maps.Animation.DROP
        });

        markerRef.current = marker;
        setIsMapLoaded(true);
      } else {
        console.error('Geocoding failed:', status);
        setGeocodingError('Unable to locate the address on the map');
        setIsMapLoaded(true); // Still show the map container
      }
    });
  }, [address, propertyName]);

  // Initialize Google Maps
  useEffect(() => {
    if (!mapRef.current || isMapLoaded) return;

    const initMap = () => {
      geocodeAndCreateMap();
    };

    // Check if Google Maps is already loaded
    if (window.google && window.google.maps) {
      initMap();
    } else {
      // Load Google Maps script dynamically
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_CONFIG.API_KEY}&libraries=geometry,places&callback=initTransactionMap`;
      script.async = true;
      script.defer = true;
      
      // Define global callback
      window.initTransactionMap = initMap;
      
      document.head.appendChild(script);
    }

    return () => {
      // Cleanup
      if (markerRef.current) {
        markerRef.current.setMap(null);
      }
    };
  }, [address, propertyName, isMapLoaded, geocodeAndCreateMap]);

  return (
    <div className={`w-full h-full relative ${className}`}>
      {/* Google Maps Container */}
      <div 
        ref={mapRef} 
        className="w-full h-full rounded-lg overflow-hidden"
        style={{ minHeight: '192px' }}
      />
      
      {/* Loading Overlay */}
      {(!isMapLoaded || isGeocoding) && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">
              {isGeocoding ? 'Locating address...' : 'Loading map...'}
            </p>
          </div>
        </div>
      )}

      {/* Error State */}
      {geocodingError && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center rounded-lg">
          <div className="text-center p-4">
            <div className="text-gray-400 mb-2">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <p className="text-sm text-gray-600 mb-2">{geocodingError}</p>
            <p className="text-xs text-gray-500">{address}</p>
          </div>
        </div>
      )}
    </div>
  );
}

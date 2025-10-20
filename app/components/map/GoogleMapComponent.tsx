"use client";

import { useEffect, useRef, useState, useCallback } from 'react';
import { PropertyData } from '@/lib/map-types';
import { completeMockProperties, getPropertyTypeColor } from '@/lib/map-mockup-data';
import { GOOGLE_MAPS_CONFIG } from '@/lib/google-maps-config';
import { GoogleMap, GoogleMarker, GoogleInfoWindow } from '@/lib/google-maps-types';
import { formatCurrency, formatNRA } from '@/lib/format-utils';

interface GoogleMapComponentProps {
  onPropertyClick: (property: PropertyData) => void;
  selectedProperty: PropertyData | null;
  filteredProperties?: PropertyData[]; // Add filtered properties prop
}

// Global flag to prevent multiple Google Maps API loads
let isGoogleMapsLoading = false;

export default function GoogleMapComponent({ onPropertyClick, selectedProperty, filteredProperties }: GoogleMapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<GoogleMap | null>(null);
  const markersRef = useRef<GoogleMarker[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [isMapRendered, setIsMapRendered] = useState(false);
  const [markersVisible, setMarkersVisible] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const infoWindowRef = useRef<GoogleInfoWindow | null>(null);
  const onPropertyClickRef = useRef(onPropertyClick);
  const isInitializedRef = useRef(false);
  const markersAddedRef = useRef(false);
  const animationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const hoveredMarkersRef = useRef<Set<string>>(new Set());
  const selectedMarkerRef = useRef<string | null>(null);

  // Update ref when prop changes
  useEffect(() => {
    onPropertyClickRef.current = onPropertyClick;
  }, [onPropertyClick]);

  // Function to fit map bounds to show all markers
  const fitMapToMarkers = useCallback((map: GoogleMap) => {
    if (markersRef.current.length === 0) return;
    
    if (markersRef.current.length === 1) {
      // For single marker, center on it with a reasonable zoom level
      const marker = markersRef.current[0];
      if (marker && marker.getPosition) {
        const position = marker.getPosition();
        if (position) {
          map.setCenter({ lat: position.lat(), lng: position.lng() });
          map.setZoom(14); // Reasonable zoom level for single property
          console.log('Map centered on single marker');
        }
      }
      return;
    }
    
    // For multiple markers, fit bounds to show all
    const bounds = new window.google.maps.LatLngBounds();
    
    // Add all marker positions to bounds
    markersRef.current.forEach(marker => {
      if (marker && marker.getPosition) {
        const position = marker.getPosition();
        if (position) {
          bounds.extend(position);
        }
      }
    });
    
    // Fit map to bounds with padding
    map.fitBounds(bounds, {
      top: 50,
      right: 50,
      bottom: 50,
      left: 50
    });
    
    // Ensure minimum zoom level (prevent zooming in too much)
    const listener = window.google.maps.event.addListener(map, 'bounds_changed', () => {
      if (map.getZoom()! > 15) {
        map.setZoom(15);
      }
      window.google.maps.event.removeListener(listener);
    });
    
    console.log(`Map centered and fitted to show ${markersRef.current.length} markers`);
  }, []);

  // Function to add subtle pulsing animation to all markers
  const addPulsingAnimation = useCallback((): NodeJS.Timeout | null => {
    if (markersRef.current.length === 0) return null;
    
    let animationPhase = 0;
    const animationInterval = setInterval(() => {
      if (markersRef.current.length === 0) {
        clearInterval(animationInterval);
        return;
      }
      
      // Slower, more natural animation
      animationPhase += 0.4;
      const pulseIntensity = 0.15 + 0 * Math.sin(animationPhase);
      const sizeVariation = 0.8 + 0.08 * Math.sin(animationPhase);
      
      markersRef.current.forEach(marker => {
        if (marker && marker.getIcon) {
          const currentIcon = marker.getIcon();
          if (currentIcon && typeof currentIcon === 'object') {
            const property = completeMockProperties.find(p => p.name === marker.getTitle());
            if (property) {
              // Skip animation for hovered or selected markers
              const markerTitle = marker.getTitle();
              if (hoveredMarkersRef.current.has(markerTitle) || selectedMarkerRef.current === markerTitle) {
                return;
              }
              
              marker.setIcon({
                ...currentIcon,
                scale: 10 * sizeVariation,
                fillOpacity: 0.7 + pulseIntensity,
                strokeWeight: 0, // Remove border for cleaner look
                strokeColor: 'transparent'
              });
            }
          }
        }
      });
    }, 150); // Slower update frequency for smoother animation
    
    // Store interval reference for cleanup
    return animationInterval;
  }, []);

  // Add property markers to the map
  const addPropertyMarkers = useCallback((map: GoogleMap) => {
    // Use filtered properties if provided, otherwise use all properties
    const propertiesToShow = filteredProperties || completeMockProperties;
    
    console.log('addPropertyMarkers called with map:', map);
    console.log('Adding markers for properties:', propertiesToShow.length);
    
    // Clear existing markers first
    markersRef.current.forEach(marker => {
      if (marker && marker.setMap) {
        marker.setMap(null);
      }
    });
    markersRef.current = [];
    
    // Reset the added flag
    markersAddedRef.current = false;

    propertiesToShow.forEach((property, index) => {
      console.log(`Creating marker ${index + 1} for property:`, property.name, 'at position:', property.location);
      
      // Validate property data
      if (!property.location || typeof property.location.lat !== 'number' || typeof property.location.lng !== 'number') {
        console.error('Invalid property location data:', property.name, property.location);
        return;
      }
      
      const marker = new window.google.maps.Marker({
        position: { lat: property.location.lat, lng: property.location.lng },
        map: map,
        title: property.name,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: getPropertyTypeColor(property.type),
          fillOpacity: 0.8,
          strokeColor: 'transparent',
          strokeWeight: 0,
          anchor: new window.google.maps.Point(0, 0)
        },
        animation: window.google.maps.Animation.DROP,
        optimized: false
      });

      // Add click listener
      marker.addListener('click', () => {
        // Close any existing InfoWindow
        if (infoWindowRef.current) {
          infoWindowRef.current.close();
        }
        
        // Create new InfoWindow
        const infoWindow = new window.google.maps.InfoWindow({
          content: createInfoWindowContent(property),
          maxWidth: 350,
          pixelOffset: new window.google.maps.Size(0, -10)
        });
        
        // Store reference
        infoWindowRef.current = infoWindow;
        
        // Open InfoWindow at marker position
        infoWindow.open(map, marker);
        
        // Handle property click
        onPropertyClickRef.current(property);
      });

      // Add enhanced hover effects with smooth animation
      marker.addListener('mouseover', () => {
        // Add marker to hovered set to stop pulsing animation
        hoveredMarkersRef.current.add(property.name);
        
        marker.setIcon({
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 14,
          fillColor: getPropertyTypeColor(property.type),
          fillOpacity: 1,
          strokeColor: 'transparent',
          strokeWeight: 0,
          anchor: new window.google.maps.Point(0, 0)
        });
        
        // Add gentle pulsing animation on hover
        let pulseCount = 0;
        const pulseInterval = setInterval(() => {
          if (pulseCount >= 2) {
            clearInterval(pulseInterval);
            return;
          }
          
          const currentScale = marker.getIcon()?.scale || 14;
          marker.setIcon({
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: currentScale === 14 ? 16 : 14,
            fillColor: getPropertyTypeColor(property.type),
            fillOpacity: 1,
            strokeColor: 'transparent',
            strokeWeight: 0,
            anchor: new window.google.maps.Point(0, 0)
          });
          
          pulseCount++;
        }, 300); // Slower, more elegant pulse
      });

      marker.addListener('mouseout', () => {
        // Remove marker from hovered set to resume pulsing animation
        hoveredMarkersRef.current.delete(property.name);
        
        marker.setIcon({
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: getPropertyTypeColor(property.type),
          fillOpacity: 0.8,
          strokeColor: 'transparent',
          strokeWeight: 0,
          anchor: new window.google.maps.Point(0, 0)
        });
      });

      markersRef.current.push(marker);
    });
    
    // Mark as added after all markers are created
    markersAddedRef.current = true;
    console.log(`Successfully created ${markersRef.current.length} markers`);
    
    // Add subtle pulsing animation to all markers
    if (animationIntervalRef.current) {
      clearInterval(animationIntervalRef.current);
    }
    const interval = addPulsingAnimation();
    animationIntervalRef.current = interval;
    
    // Auto-center map to show all markers
    if (markersRef.current.length > 0) {
      fitMapToMarkers(map);
    }
  }, [filteredProperties]); // Add filteredProperties as dependency

  // Update markers when filtered properties change
  useEffect(() => {
    if (isMapLoaded && mapInstanceRef.current && markersAddedRef.current) {
      console.log('Filtered properties changed, updating markers...');
      addPropertyMarkers(mapInstanceRef.current);
    }
  }, [filteredProperties, isMapLoaded, addPropertyMarkers]);

  // Initialize Google Maps
  useEffect(() => {
    if (!mapRef.current || isInitializedRef.current) {
      console.log('Skipping map initialization:', {
        hasMapRef: !!mapRef.current,
        isInitialized: isInitializedRef.current
      });
      return;
    }


    const initMap = () => {
      if (!window.google || !window.google.maps) {
        console.error('Google Maps not loaded');
        return;
      }
      
      isInitializedRef.current = true;

      const map = new window.google.maps.Map(mapRef.current!, {
        center: GOOGLE_MAPS_CONFIG.DEFAULT_CENTER,
        zoom: GOOGLE_MAPS_CONFIG.DEFAULT_ZOOM,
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

      // Listen for map to be fully loaded and rendered
      const idleListener = map.addListener('idle', () => {
        console.log('Map is idle (fully loaded and rendered)');
        setIsMapRendered(true);
        
        // Add markers after map is fully rendered (only if not already added)
        if (!markersAddedRef.current) {
          console.log('Adding markers to map...');
          console.log('Map container size:', mapRef.current?.offsetWidth, 'x', mapRef.current?.offsetHeight);
          addPropertyMarkers(map);
          console.log(`Added ${markersRef.current.length} markers`);
          
          // Mark markers as visible
          setMarkersVisible(true);
          console.log('Markers marked as visible, total markers:', markersRef.current.length);
          
          // Show success message briefly
          setShowSuccessMessage(true);
          setTimeout(() => {
            setShowSuccessMessage(false);
          }, 2000);
        }
        
        // Remove the listener after first use
        window.google.maps.event.removeListener(idleListener);
      });

      // Listen for tiles to be loaded (visual rendering complete)
      map.addListener('tilesloaded', () => {
        console.log('Map tiles loaded - visual rendering complete');
        setIsMapRendered(true);
      });

      // Fallback timeout for map loading (only if markers haven't been added)
      setTimeout(() => {
        if (!isMapRendered && !markersAddedRef.current) {
          console.log('Fallback: map rendering timeout, adding markers anyway');
          setIsMapRendered(true);
          addPropertyMarkers(map);
          setMarkersVisible(true);
        }
      }, 3000);

      setIsMapLoaded(true);
    };

    // Check if Google Maps is already loaded
    if (window.google && window.google.maps) {
      initMap();
    } else {
      // Check if script is already being loaded or loaded
      const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
      if (existingScript || isGoogleMapsLoading) {
        // Script already exists or is loading, wait for it to load
        const checkLoaded = () => {
          if (window.google && window.google.maps) {
            initMap();
          } else {
            setTimeout(checkLoaded, 100);
          }
        };
        checkLoaded();
      } else {
        // Load Google Maps script dynamically
        isGoogleMapsLoading = true;
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_CONFIG.API_KEY}&libraries=geometry,places&callback=initGoogleMaps`;
        script.async = true;
        script.defer = true;
        
        // Define global callback
        window.initGoogleMaps = () => {
          isGoogleMapsLoading = false;
          initMap();
        };
        
        document.head.appendChild(script);
      }
    }

    return () => {
      console.log('GoogleMapComponent cleanup running...');
      
      // Cleanup animation interval
      if (animationIntervalRef.current) {
        clearInterval(animationIntervalRef.current);
        animationIntervalRef.current = null;
      }
      
      // Clear hovered markers set and selected marker
      hoveredMarkersRef.current.clear();
      selectedMarkerRef.current = null;
      
      // Cleanup all markers
      markersRef.current.forEach(marker => {
        if (marker && marker.setMap) {
          marker.setMap(null);
        }
      });
      markersRef.current = [];
      
      // Close InfoWindow if it exists
      if (infoWindowRef.current) {
        infoWindowRef.current.close();
        infoWindowRef.current = null;
      }
      
      // Reset all loading states
      setIsMapLoaded(false);
      setIsMapRendered(false);
      setMarkersVisible(false);
      setShowSuccessMessage(false);
      isInitializedRef.current = false;
      markersAddedRef.current = false;
    };
  }, []); // Remove dependencies to prevent re-initialization

  // Update marker selection and show modal when property is selected from list
  useEffect(() => {
    if (!isMapLoaded || !mapInstanceRef.current) return;

    // Update selected marker reference
    selectedMarkerRef.current = selectedProperty?.name || null;

    markersRef.current.forEach(marker => {
      const propertyId = marker.getTitle();
      const isSelected = selectedProperty?.name === propertyId;
      
      if (isSelected && selectedProperty) {
        marker.setIcon({
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 16,
          fillColor: getPropertyTypeColor(selectedProperty.type),
          fillOpacity: 1,
          strokeColor: 'transparent',
          strokeWeight: 0,
          anchor: new window.google.maps.Point(0, 0)
        });
        
        // Center map on selected property
        if (mapInstanceRef.current) {
          mapInstanceRef.current.panTo({
            lat: selectedProperty.location.lat,
            lng: selectedProperty.location.lng
          });
        }

        // Show InfoWindow when property is selected from list
        
        // Close any existing InfoWindow
        if (infoWindowRef.current) {
          infoWindowRef.current.close();
        }
        
        // Create new InfoWindow
        const infoWindow = new window.google.maps.InfoWindow({
          content: createInfoWindowContent(selectedProperty),
          maxWidth: 350,
          pixelOffset: new window.google.maps.Size(0, -10)
        });
        
        // Store reference
        infoWindowRef.current = infoWindow;
        
        // Open InfoWindow at marker position
        if (mapInstanceRef.current) {
          infoWindow.open(mapInstanceRef.current, marker);
        }
      } else {
        // Reset to normal size
        const property = completeMockProperties.find(p => p.name === propertyId);
        if (property) {
          marker.setIcon({
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: getPropertyTypeColor(property.type),
            fillOpacity: 0.8,
            strokeColor: 'transparent',
            strokeWeight: 0,
            anchor: new window.google.maps.Point(0, 0)
          });
        }
      }
    });
  }, [selectedProperty, isMapLoaded, showModal]);

  // Update modal content when selectedProperty changes
  useEffect(() => {
    if (selectedProperty && showModal) {
      // Modal content is updated via the selectedProperty prop
    }
  }, [selectedProperty, showModal]);

  // Close modal when no property is selected
  useEffect(() => {
    if (!selectedProperty && showModal) {
      setShowModal(false);
    }
  }, [selectedProperty, showModal]);

  // Debug: Monitor marker visibility
  useEffect(() => {
    console.log('Marker visibility state changed:', {
      markersVisible,
      markersCount: markersRef.current.length,
      isMapLoaded,
      isMapRendered,
      isInitialized: isInitializedRef.current,
      markersAdded: markersAddedRef.current
    });
  }, [markersVisible, isMapLoaded, isMapRendered]);



  // Function to create InfoWindow content
  const createInfoWindowContent = (property: PropertyData) => {

    return `
      <div style="
        max-width: 400px; 
        // min-width: 400px; 
        min-height: 280px; 
        max-height: 320px; 
        padding: 8px; 
        font-family: system-ui, -apple-system, sans-serif;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        word-wrap: break-word;
        overflow-wrap: break-word;
        width: fit-content;
      ">
        <!-- Header -->
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; flex-shrink: 0; min-width: 0;">
          <div style="display: flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 20px; background-color: ${getPropertyTypeColor(property.type)}; color: white; font-size: 12px; font-weight: 500; flex-shrink: 0;">
            <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
            ${property.type}
          </div>
          <span style="font-size: 14px; color: #6b7280; font-weight: 500; flex-shrink: 0;">#${property.id}</span>
        </div>
        
        <!-- Title Section -->
        <div style="flex-shrink: 0; margin-bottom: 16px; min-width: 0;">
          <h3 style="font-size: 18px; font-weight: bold; color: #111827; margin: 0 0 4px 0; line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; word-break: break-word;">${property.name}</h3>
          <p style="font-size: 14px; font-weight: 600; color: #374151; margin: 0; line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; word-break: break-word;">${property.reitName}</p>
        </div>
        
        <!-- Metrics Section -->
        <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; flex: 1; min-height: 120px; min-width: 0;">
          <div style="display: flex; gap: 8px; justify-content: space-between; align-items: center; min-width: 0;">
            <span style="font-size: 14px; color: #6b7280; flex-shrink: 0;">Year Built:</span>
            <span style="font-size: 14px; font-weight: 500; color: #111827; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${property.yearBuilt}</span>
          </div>
          <div style="display: flex; gap: 8px; justify-content: space-between; align-items: center; min-width: 0;">
            <span style="font-size: 14px; color: #6b7280; flex-shrink: 0;">NRA(tsubo):</span>
            <span style="font-size: 14px; font-weight: 500; color: #111827; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${formatNRA(property.nra)}</span>
          </div>
          
          <div style="display: flex; gap: 8px; justify-content: space-between; align-items: center; min-width: 0;">
            <span style="font-size: 14px; color: #6b7280; flex-shrink: 0;">Appraisal Price(Total):</span>
            <span style="font-size: 14px; font-weight: 500; color: #111827; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${formatCurrency(property.appraisalValue)}</span>
          </div>
          <div style="display: flex; gap: 8px; justify-content: space-between; align-items: center; min-width: 0;">
            <span style="font-size: 14px; color: #6b7280; flex-shrink: 0;">Acquisition Price(per tsubo):</span>
            <span style="font-size: 14px; font-weight: 500; color: #111827; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${formatCurrency(property.acquisitionPricePerTsubo)}</span>
          </div>
          <div style="display: flex; gap: 8px; justify-content: space-between; align-items: center; min-width: 0;">
            <span style="font-size: 14px; color: #6b7280; flex-shrink: 0;">Appraisal NOI Yield(%):</span>
            <span style="font-size: 14px; font-weight: 500; color: #111827; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${property.noiYield}%</span>
          </div>
        </div>
        
        <!-- Footer Button -->
        <div style="flex-shrink: 0; border-top: 1px solid #e5e7eb; padding-top: 12px; min-width: 0;">
          <button onclick="window.location.href='/properties/${property.id}'" style="width: 100%; text-align: center; color: #2563eb; font-weight: 500; font-size: 14px; background: none; border: none; cursor: pointer; text-decoration: underline; padding: 8px 0; transition: color 0.2s; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            View Asset Details →
          </button>
        </div>
      </div>
    `;
  };

  return (
    <div className="w-full h-full relative">
      {/* Google Maps Container */}
      <div 
        ref={mapRef} 
        className="w-full h-full"
        style={{ minHeight: '400px' }}
      />
      
              {/* Loading Overlay */}
        {(!isMapLoaded || !isMapRendered || !markersVisible) && (
          <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10 transition-opacity duration-300">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <div className="space-y-2">
                <p className="text-gray-600 font-medium">
                  {!isMapLoaded && "Loading Google Maps..."}
                  {isMapLoaded && !isMapRendered && "Rendering map tiles..."}
                  {isMapRendered && !markersVisible && "Loading properties..."}
                </p>
                <div className="w-48 bg-gray-200 rounded-full h-2 mx-auto">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: !isMapLoaded ? '33%' : !isMapRendered ? '66%' : '100%'
                    }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500">
                  {!isMapLoaded && "Initializing map engine"}
                  {isMapLoaded && !isMapRendered && "Loading map tiles and rendering"}
                  {isMapRendered && !markersVisible && "Adding property markers"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-20 animate-fade-in">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">Map loaded successfully!</span>
            </div>
          </div>
        )}
      
      {/* InfoWindow is now handled by Google Maps API directly */}
    </div>
  );
}
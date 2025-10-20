"use client";

import { PropertyData } from '@/lib/map-types';
import GoogleMapComponent from './GoogleMapComponent';

interface MapInterfaceProps {
  onPropertyClick: (property: PropertyData) => void;
  selectedProperty: PropertyData | null;
  filteredProperties?: PropertyData[];
}

export default function MapInterface({ onPropertyClick, selectedProperty, filteredProperties }: MapInterfaceProps) {
  return (
    <div className="w-full h-full relative">
      <GoogleMapComponent 
        onPropertyClick={onPropertyClick}
        selectedProperty={selectedProperty}
        filteredProperties={filteredProperties}
      />
    </div>
  );
}

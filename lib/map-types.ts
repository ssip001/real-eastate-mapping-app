export interface PropertyData {
  id: string;
  name: string;
  reitName: string;
  type: PropertyType;
  yearBuilt: number;
  yearBuiltDate?: string; // e.g., "15 February 2019"
  nra: number; // in tsubo
  acquisitionPrice: number;
  acquisitionPricePerTsubo: number;
  appraisalValue: number;
  appraisalValuePerTsubo: number;
  noiYield: number;
  location: {
    lat: number;
    lng: number;
    address: string;
    addressJapanese?: string; // Japanese address
    district: string;
    prefecture: string;
  };
  coordinates: [number, number]; // [lng, lat] for Leaflet
  // Additional detail page fields
  floors?: string; // e.g., "10F / B2F"
  landArea?: string; // e.g., "252.4 tsubo"
  gba?: string; // Gross Building Area, e.g., "1,914.7 tsubo"
  units?: string; // e.g., "25 units"
  occupancy?: string; // e.g., "100%"
  nearestStation?: {
    name: string;
    nameJapanese?: string;
    walkingTime: string; // e.g., "3-minute walk"
  };
  // Financial details
  yearAcquired?: string; // e.g., "15 June 2025"
  noiAtAcquisition?: number;
  appraisalDate?: string; // e.g., "30 June 2025"
  ltmNoi?: number;
  // REIT details
  reitWebsite?: string;
}

export type PropertyType = 'Office' | 'Logistics' | 'Retail' | 'Residential' | 'Hotel' | 'Other';

export interface MapFilters {
  searchQuery: string;
  propertyTypes: PropertyType[];
  yearBuiltMin: number | null;   // Min Year
  yearBuiltMax: number | null;   // Max Year
  nraMin: number | null;
  nraMax: number | null;
  acquisitionPriceMin: number | null;
  acquisitionPriceMax: number | null;
  acquisitionPricePerTsuboMin: number | null;
  acquisitionPricePerTsuboMax: number | null;
  acquisitionNoiYieldMin: number | null;
  acquisitionNoiYieldMax: number | null;
  appraisalValueMin: number | null;
  appraisalValueMax: number | null;
  appraisalValuePerTsuboMin: number | null;
  appraisalValuePerTsuboMax: number | null;
  appraisalNoiYieldMin: number | null;
  appraisalNoiYieldMax: number | null;
}


export interface MapMarker {
  id: string;
  position: [number, number]; // [lng, lat]
  property: PropertyData;
  isSelected: boolean;
}

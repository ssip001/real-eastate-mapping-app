// Google Maps TypeScript definitions

export interface GoogleMap {
  panTo: (position: { lat: number; lng: number }) => void;
  setCenter: (position: { lat: number; lng: number }) => void;
  getCenter: () => GoogleLatLng | null;
  setZoom: (zoom: number) => void;
  getZoom: () => number;
  getBounds: () => GoogleLatLngBounds | null;
  getProjection: () => GoogleProjection | null;
  addListener: (event: string, callback: () => void) => void;
  fitBounds: (bounds: GoogleLatLngBounds, padding?: { top: number; right: number; bottom: number; left: number }) => void;
}

export interface GoogleMarker {
  setMap: (map: GoogleMap | null) => void;
  setIcon: (icon: Record<string, unknown>) => void;
  getIcon: () => Record<string, unknown> | null;
  setPosition: (position: { lat: number; lng: number }) => void;
  addListener: (event: string, callback: () => void) => void;
  getTitle: () => string;
  getPosition: () => GoogleLatLng | null;
}

export interface GoogleLatLng {
  lat(): number;
  lng(): number;
}

export interface GoogleLatLngBounds {
  getNorthEast: () => GoogleLatLng;
  getSouthWest: () => GoogleLatLng;
  extend: (point: GoogleLatLng) => void;
}

export interface GooglePoint {
  x: number;
  y: number;
}

export interface GoogleProjection {
  fromLatLngToPoint: (latLng: GoogleLatLng) => GooglePoint;
  fromLatLngToContainerPixel: (latLng: GoogleLatLng) => GooglePoint | null;
}

export interface GoogleOverlayView {
  onAdd: () => void;
  draw: () => void;
  onRemove: () => void;
  setMap: (map: GoogleMap | null) => void;
  getProjection: () => GoogleProjection | null;
}

export interface GoogleInfoWindow {
  open: (map: GoogleMap, marker: GoogleMarker) => void;
  close: () => void;
  setContent: (content: string) => void;
}

export interface GoogleSize {
  width: number;
  height: number;
}

export interface GeocoderResult {
  geometry: {
    location: {
      lat(): number;
      lng(): number;
    };
  };
  formatted_address: string;
}

export interface GeocoderRequest {
  address: string;
}

export interface GeocoderCallback {
  (results: GeocoderResult[], status: string): void;
}

export interface GoogleGeocoder {
  geocode: (request: GeocoderRequest, callback: GeocoderCallback) => void;
}

// Global window interface extension
declare global {
  interface Window {
    google: {
      maps: {
        Map: new (element: HTMLElement, options: Record<string, unknown>) => GoogleMap;
        MapTypeId: { 
          ROADMAP: string;
          SATELLITE: string;
          HYBRID: string;
          TERRAIN: string;
        };
        SymbolPath: { 
          CIRCLE: number;
          FORWARD_CLOSED_ARROW: number;
          FORWARD_OPEN_ARROW: number;
          BACKWARD_CLOSED_ARROW: number;
          BACKWARD_OPEN_ARROW: number;
        };
        Animation: { 
          DROP: number;
          BOUNCE: number;
        };
        Marker: new (options: Record<string, unknown>) => GoogleMarker;
        Geocoder: new () => GoogleGeocoder;
        Point: new (x: number, y: number) => GooglePoint;
        OverlayView: new () => GoogleOverlayView;
        LatLng: new (lat: number, lng: number) => GoogleLatLng;
        LatLngBounds: new () => GoogleLatLngBounds;
        InfoWindow: new (options: Record<string, unknown>) => GoogleInfoWindow;
        Size: new (width: number, height: number) => GoogleSize;
        event: {
          addListener: (instance: GoogleMap | GoogleMarker, event: string, callback: () => void) => void;
          removeListener: (listener: unknown) => void;
        };
      };
    };
    initTransactionMap?: () => void;
    initGoogleMaps?: () => void;
  }
}

export {};

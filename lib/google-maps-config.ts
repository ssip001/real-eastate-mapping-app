export const GOOGLE_MAPS_CONFIG = {
  // You'll need to replace this with your actual API key
  API_KEY: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY_HERE',
  
  // Default map center (Tokyo, Japan)
  DEFAULT_CENTER: {
    lat: 35.6762,
    lng: 139.6503
  },
  
  // Default zoom level
  DEFAULT_ZOOM: 12,
  
  // Map styles for a clean, professional look
  MAP_STYLES: [
    {
      featureType: 'poi',
      elementType: 'labels',
      stylers: [{ visibility: 'off' }]
    },
    {
      featureType: 'transit',
      elementType: 'labels',
      stylers: [{ visibility: 'off' }]
    },
    {
      featureType: 'landscape',
      stylers: [{ color: '#f5f5f5' }]
    },
    {
      featureType: 'water',
      stylers: [{ color: '#e3f2fd' }]
    }
  ]
};

export const getGoogleMapsScriptUrl = () => {
  return `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_CONFIG.API_KEY}&libraries=geometry,places`;
};

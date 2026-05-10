/**
 * Map Configuration and Constants
 * All Leaflet and map-related configuration
 */

import L from 'leaflet';

/**
 * OpenStreetMap Tile Layer Configuration
 * Free and open-source tiles
 */
export const OSM_TILE_LAYER = {
  url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19,
  minZoom: 2,
};

/**
 * Alternative tile layers (free options)
 */
export const TILE_LAYERS = {
  osm: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  tonerLite: {
    url: 'https://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  CartoDB: {
    url: 'https://{s}.basemaps.cartocdn.com/positron/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://cartodb.com/attributions">CartoDB</a>',
  },
};

/**
 * Default map center (India center as default)
 */
export const DEFAULT_MAP_CENTER = {
  lat: 20.5937,
  lng: 78.9629,
};

/**
 * Default zoom levels
 */
export const ZOOM_LEVELS = {
  world: 2,
  continent: 4,
  country: 6,
  region: 9,
  city: 12,
  neighborhood: 15,
  street: 17,
  building: 19,
};

/**
 * Map default options
 */
export const MAP_OPTIONS: L.MapOptions = {
  zoom: ZOOM_LEVELS.city,
  center: [DEFAULT_MAP_CENTER.lat, DEFAULT_MAP_CENTER.lng],
  zoomControl: true,
  scrollWheelZoom: true,
  dragging: true,
  touchZoom: true,
  doubleClickZoom: true,
  boxZoom: true,
};

/**
 * User location marker icon
 */
export const createUserLocationIcon = (): L.Icon => {
  return L.icon({
    iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgdmlld0JveD0iMCAwIDMyIDMyIj48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSI4IiBmaWxsPSIjMzM2N2RmIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMiIvPjxjaXJjbGUgY3g9IjE2IiBjeT0iMTYiIHI9IjQiIGZpbGw9IiNmZmYiLz48L3N2Zz4=',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
    className: 'user-location-marker',
  });
};

/**
 * Gym marker icon
 */
export const createGymMarkerIcon = (selected: boolean = false): L.Icon => {
  const color = selected ? '#ef4444' : '#8b5cf6'; // red if selected, purple otherwise
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z"/>
  </svg>`;

  return L.divIcon({
    html: `<div style="background-color: ${color}; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.2);">
      ${svg}
    </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
    className: 'gym-marker',
  });
};

/**
 * Polyline options for routes
 */
export const ROUTE_POLYLINE_OPTIONS: L.PolylineOptions = {
  color: '#0ea5e9',
  weight: 4,
  opacity: 0.8,
  dashArray: '5, 5',
  lineCap: 'round',
  lineJoin: 'round',
};

/**
 * Polyline options for highlighted route
 */
export const ROUTE_POLYLINE_ACTIVE_OPTIONS: L.PolylineOptions = {
  color: '#06b6d4',
  weight: 5,
  opacity: 1,
  dashArray: undefined,
  lineCap: 'round',
  lineJoin: 'round',
};

/**
 * Circle options for user location radius
 */
export const LOCATION_RADIUS_OPTIONS: L.CircleOptions = {
  color: '#3367df',
  fillColor: '#3367df',
  fillOpacity: 0.1,
  weight: 2,
  dashArray: '5, 5',
};

/**
 * Leaflet custom CSS for markers
 */
export const MARKER_CSS = `
  .user-location-marker img {
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
  }

  .gym-marker div {
    transition: all 0.2s ease;
  }

  .gym-marker:hover div {
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  }

  .leaflet-popup-content {
    font-family: inherit;
  }

  .leaflet-popup-close-button {
    color: #333;
  }
`;

/**
 * Get appropriate zoom level based on distance
 */
export const getZoomForDistance = (distanceKm: number): number => {
  if (distanceKm < 0.5) return ZOOM_LEVELS.street;
  if (distanceKm < 1) return ZOOM_LEVELS.neighborhood;
  if (distanceKm < 2) return ZOOM_LEVELS.region;
  if (distanceKm < 5) return ZOOM_LEVELS.city;
  if (distanceKm < 10) return ZOOM_LEVELS.city - 1;
  return ZOOM_LEVELS.region;
};

/**
 * Animate map to bounds with padding
 */
export const fitBoundsPadding: L.FitBoundsOptions = {
  padding: [50, 50],
  maxZoom: ZOOM_LEVELS.neighborhood,
};

/**
 * Search/Geocoding service using OpenStreetMap Nominatim (free, no API key needed)
 * Note: Use responsibly - check Nominatim usage policy
 */
export const NOMINATIM_API = {
  baseUrl: 'https://nominatim.openstreetmap.org',
  searchUrl: 'https://nominatim.openstreetmap.org/search',
  reverseUrl: 'https://nominatim.openstreetmap.org/reverse',
};

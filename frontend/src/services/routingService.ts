/**
 * Routing & Distance Service
 * Handles distance calculations and route planning
 */

export interface LocationCoords {
  lat: number;
  lng: number;
}

export interface DistanceResult {
  distance: number; // in km
  duration: number; // in minutes (estimated)
}

export interface RouteCoord {
  lat: number;
  lng: number;
}

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
export const calculateDistance = (
  from: LocationCoords,
  to: LocationCoords
): number => {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(to.lat - from.lat);
  const dLon = toRad(to.lng - from.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 10) / 10; // Round to 1 decimal place
};

/**
 * Convert degrees to radians
 */
const toRad = (degrees: number): number => {
  return (degrees * Math.PI) / 180;
};

/**
 * Estimate travel time based on distance and mode of transport
 * Returns time in minutes
 */
export const estimateTravelTime = (
  distanceKm: number,
  transport: 'car' | 'foot' | 'bike' = 'car'
): number => {
  const speeds = {
    car: 30, // km/h average in city
    bike: 15, // km/h
    foot: 5, // km/h
  };

  const speedKmH = speeds[transport];
  const timeMinutes = (distanceKm / speedKmH) * 60;

  return Math.ceil(timeMinutes); // Round up
};

/**
 * Calculate bearing between two coordinates (for route visualization)
 * Returns bearing in degrees (0-360)
 */
export const calculateBearing = (
  from: LocationCoords,
  to: LocationCoords
): number => {
  const dLon = toRad(to.lng - from.lng);
  const y = Math.sin(dLon) * Math.cos(toRad(to.lat));
  const x =
    Math.cos(toRad(from.lat)) * Math.sin(toRad(to.lat)) -
    Math.sin(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.cos(dLon);

  const bearing = Math.atan2(y, x);
  return (toDeg(bearing) + 360) % 360;
};

/**
 * Convert radians to degrees
 */
const toDeg = (radians: number): number => {
  return (radians * 180) / Math.PI;
};

/**
 * Generate a simple curved route between two points
 * Uses quadratic interpolation for smoother paths
 */
export const generateRoutePath = (
  from: LocationCoords,
  to: LocationCoords,
  points: number = 30
): RouteCoord[] => {
  const path: RouteCoord[] = [];

  // Calculate midpoint
  const midLat = (from.lat + to.lat) / 2;
  const midLng = (from.lng + to.lng) / 2;

  // Add curve offset perpendicular to direct line
  const dLat = to.lat - from.lat;
  const dLng = to.lng - from.lng;
  const offset = Math.sqrt(dLat * dLat + dLng * dLng) * 0.05; // 5% curve

  for (let i = 0; i <= points; i++) {
    const t = i / points;

    // Quadratic Bezier curve with middle control point
    const lat =
      Math.pow(1 - t, 2) * from.lat +
      2 * (1 - t) * t * (midLat + offset) +
      Math.pow(t, 2) * to.lat;

    const lng =
      Math.pow(1 - t, 2) * from.lng +
      2 * (1 - t) * t * (midLng + offset) +
      Math.pow(t, 2) * to.lng;

    path.push({ lat, lng });
  }

  return path;
};

/**
 * Get distance and duration result for two locations
 */
export const getRouteInfo = (
  from: LocationCoords,
  to: LocationCoords,
  transport: 'car' | 'foot' | 'bike' = 'car'
): DistanceResult => {
  const distance = calculateDistance(from, to);
  const duration = estimateTravelTime(distance, transport);

  return {
    distance,
    duration,
  };
};

/**
 * Sort locations by distance from a reference point
 */
export const sortByDistance = (
  from: LocationCoords,
  locations: Array<LocationCoords & { id?: string; [key: string]: any }>
): Array<LocationCoords & { id?: string; distance?: number; [key: string]: any }> => {
  return locations
    .map((location) => ({
      ...location,
      distance: calculateDistance(from, location),
    }))
    .sort((a, b) => (a.distance || 0) - (b.distance || 0));
};

/**
 * Filter locations within a radius
 */
export const filterByRadius = (
  center: LocationCoords,
  locations: Array<LocationCoords & { id?: string; [key: string]: any }>,
  radiusKm: number
): Array<LocationCoords & { id?: string; distance?: number; [key: string]: any }> => {
  return locations
    .map((location) => ({
      ...location,
      distance: calculateDistance(center, location),
    }))
    .filter((location) => (location.distance || 0) <= radiusKm);
};

/**
 * Get bounding box for a list of coordinates
 * Useful for map viewport calculations
 */
export interface BoundingBox {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}

export const getBoundingBox = (
  coordinates: LocationCoords[]
): BoundingBox => {
  if (coordinates.length === 0) {
    return {
      minLat: 0,
      maxLat: 0,
      minLng: 0,
      maxLng: 0,
    };
  }

  return {
    minLat: Math.min(...coordinates.map((c) => c.lat)),
    maxLat: Math.max(...coordinates.map((c) => c.lat)),
    minLng: Math.min(...coordinates.map((c) => c.lng)),
    maxLng: Math.max(...coordinates.map((c) => c.lng)),
  };
};

/**
 * Calculate zoom level for a bounding box
 */
export const calculateZoomLevel = (
  bounds: BoundingBox,
  mapWidth: number = 800,
  mapHeight: number = 600
): number => {
  const latDiff = bounds.maxLat - bounds.minLat;
  const lngDiff = bounds.maxLng - bounds.minLng;

  // Add some padding
  const maxDiff = Math.max(latDiff, lngDiff) * 1.2;

  // Rough zoom level calculation
  const zoom = Math.log2(360 / maxDiff);
  return Math.max(1, Math.min(18, Math.floor(zoom)));
};

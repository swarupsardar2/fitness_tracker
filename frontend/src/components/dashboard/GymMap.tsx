/**
 * Interactive Gym Map Component
 * Displays gyms on an OpenStreetMap with user location
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  OSM_TILE_LAYER,
  DEFAULT_MAP_CENTER,
  MAP_OPTIONS,
  createUserLocationIcon,
  createGymMarkerIcon,
  ROUTE_POLYLINE_OPTIONS,
  ROUTE_POLYLINE_ACTIVE_OPTIONS,
  LOCATION_RADIUS_OPTIONS,
  MARKER_CSS,
  fitBoundsPadding,
} from '@/lib/mapConfig';
import {
  calculateDistance,
  generateRoutePath,
  getRouteInfo,
  getBoundingBox,
  calculateZoomLevel,
} from '@/services/routingService';

interface LocationCoords {
  lat: number;
  lng: number;
}

interface GymMarker {
  id: string;
  name: string;
  location: LocationCoords;
  address?: string;
  rating?: number;
  distance?: number;
  monthlyFee?: number;
  image?: string;
}

interface GymMapProps {
  gyms: GymMarker[];
  userLocation: LocationCoords | null;
  onGymSelect?: (gymId: string) => void;
  selectedGymId?: string | null;
  showRadius?: boolean;
  radiusKm?: number;
  showRoute?: boolean;
  routeToGym?: string | null;
}

const GymMapComponent: React.FC<GymMapProps> = ({
  gyms,
  userLocation,
  onGymSelect,
  selectedGymId = null,
  showRadius = false,
  radiusKm = 10,
  showRoute = true,
  routeToGym = null,
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const userMarkerRef = useRef<L.Marker | null>(null);
  const routeLayerRef = useRef<L.Polyline | null>(null);
  const radiusCircleRef = useRef<L.Circle | null>(null);
  const [mapReady, setMapReady] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current) return;

    // Create map
    const map = L.map(mapContainer.current, MAP_OPTIONS);

    // Add tile layer
    L.tileLayer(OSM_TILE_LAYER.url, {
      attribution: OSM_TILE_LAYER.attribution,
      maxZoom: OSM_TILE_LAYER.maxZoom,
      minZoom: OSM_TILE_LAYER.minZoom,
    }).addTo(map);

    // Add custom CSS for markers
    const style = document.createElement('style');
    style.textContent = MARKER_CSS;
    document.head.appendChild(style);

    mapRef.current = map;
    setMapReady(true);

    return () => {
      map.remove();
      style.remove();
    };
  }, []);

  // Add/update user location marker
  useEffect(() => {
    if (!mapReady || !mapRef.current || !userLocation) return;

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng([userLocation.lat, userLocation.lng]);
    } else {
      const marker = L.marker(
        [userLocation.lat, userLocation.lng],
        {
          icon: createUserLocationIcon(),
          zIndexOffset: 1000,
        }
      )
        .bindPopup(
          `<div class="p-2"><strong>Your Location</strong></div>`,
          { closeButton: false }
        )
        .addTo(mapRef.current);

      userMarkerRef.current = marker;
    }

    // Update radius circle
    if (showRadius) {
      if (radiusCircleRef.current) {
        radiusCircleRef.current.setLatLng([userLocation.lat, userLocation.lng]);
        radiusCircleRef.current.setRadius(radiusKm * 1000); // Convert km to meters
      } else {
        const circle = L.circle(
          [userLocation.lat, userLocation.lng],
          {
            radius: radiusKm * 1000,
            ...LOCATION_RADIUS_OPTIONS,
          }
        ).addTo(mapRef.current);

        radiusCircleRef.current = circle;
      }
    } else if (radiusCircleRef.current) {
      radiusCircleRef.current.remove();
      radiusCircleRef.current = null;
    }
  }, [mapReady, userLocation, showRadius, radiusKm]);

  // Add/update gym markers
  useEffect(() => {
    if (!mapReady || !mapRef.current) return;

    // Remove old markers not in current gyms
    Object.keys(markersRef.current).forEach((markerId) => {
      if (!gyms.find((g) => g.id === markerId)) {
        markersRef.current[markerId].remove();
        delete markersRef.current[markerId];
      }
    });

    // Add new markers or update existing ones
    gyms.forEach((gym) => {
      const isSelected = gym.id === selectedGymId;

      if (markersRef.current[gym.id]) {
        // Update icon if selection changed
        markersRef.current[gym.id].setIcon(createGymMarkerIcon(isSelected));
      } else {
        // Create new marker
        const marker = L.marker(
          [gym.location.lat, gym.location.lng],
          {
            icon: createGymMarkerIcon(isSelected),
            title: gym.name,
          }
        );

        // Create popup content
        const popupContent = `
          <div class="w-48 p-3">
            <h3 class="font-bold text-sm mb-1 text-foreground">${gym.name}</h3>
            ${gym.address ? `<p class="text-xs text-muted-foreground mb-2">${gym.address}</p>` : ''}
            <div class="flex items-center gap-1 mb-2">
              ${gym.rating ? `<span class="text-xs">⭐ ${gym.rating}</span>` : ''}
              ${gym.distance ? `<span class="text-xs">📍 ${gym.distance} km</span>` : ''}
            </div>
            ${gym.monthlyFee ? `<p class="text-xs font-semibold text-primary">₹${gym.monthlyFee}/month</p>` : ''}
          </div>
        `;

        marker.bindPopup(popupContent);

        marker.on('click', () => {
          if (onGymSelect) {
            onGymSelect(gym.id);
          }
          marker.openPopup();
        });

        marker.addTo(mapRef.current);
        markersRef.current[gym.id] = marker;
      }
    });
  }, [mapReady, gyms, selectedGymId, onGymSelect]);

  // Handle route display
  useEffect(() => {
    if (
      !mapReady ||
      !mapRef.current ||
      !userLocation ||
      !routeToGym ||
      !showRoute
    ) {
      if (routeLayerRef.current) {
        routeLayerRef.current.remove();
        routeLayerRef.current = null;
      }
      return;
    }

    const targetGym = gyms.find((g) => g.id === routeToGym);
    if (!targetGym) return;

    // Remove old route
    if (routeLayerRef.current) {
      routeLayerRef.current.remove();
      routeLayerRef.current = null;
    }

    // Generate route path
    const routePath = generateRoutePath(userLocation, targetGym.location, 40);

    // Create polyline
    const polyline = L.polyline(
      routePath.map((point) => [point.lat, point.lng]),
      ROUTE_POLYLINE_ACTIVE_OPTIONS
    ).addTo(mapRef.current);

    routeLayerRef.current = polyline;

    // Fit map to route bounds
    const bounds = L.latLngBounds(
      [userLocation.lat, userLocation.lng],
      [targetGym.location.lat, targetGym.location.lng]
    );

    mapRef.current.fitBounds(bounds, fitBoundsPadding);
  }, [mapReady, userLocation, routeToGym, gyms, showRoute]);

  // Fit bounds to show all gyms and user location
  const fitMapToView = useCallback(() => {
    if (!mapReady || !mapRef.current) return;

    const allPoints: LocationCoords[] = [];

    if (userLocation) {
      allPoints.push(userLocation);
    }

    gyms.forEach((gym) => {
      allPoints.push(gym.location);
    });

    if (allPoints.length === 0) {
      mapRef.current.setView(
        [DEFAULT_MAP_CENTER.lat, DEFAULT_MAP_CENTER.lng],
        13
      );
      return;
    }

    if (allPoints.length === 1) {
      mapRef.current.setView(
        [allPoints[0].lat, allPoints[0].lng],
        15
      );
      return;
    }

    const bounds = getBoundingBox(allPoints);
    const zoom = calculateZoomLevel(bounds);

    const latLngBounds = L.latLngBounds(
      [bounds.minLat, bounds.minLng],
      [bounds.maxLat, bounds.maxLng]
    );

    mapRef.current.fitBounds(latLngBounds, fitBoundsPadding);
  }, [mapReady, userLocation, gyms]);

  return (
    <>
      <style>{MARKER_CSS}</style>
      <div
        ref={mapContainer}
        className="w-full h-[600px] rounded-lg overflow-hidden bg-muted"
        data-testid="gym-map"
      />
      <div className="absolute bottom-4 right-4 z-40 flex flex-col gap-2">
        <button
          onClick={fitMapToView}
          className="bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-2 shadow-lg transition-all hover:shadow-xl"
          title="Fit all gyms to view"
          aria-label="Fit map to gyms"
        >
          <svg
            className="w-5 h-5 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 8V4m0 0h4M4 4l5 5m11-5v4m0 0h-4m4 0l-5 5M4 20v-4m0 0h4m-4 0l5-5m11 5v-4m0 0h-4m4 0l-5-5"
            />
          </svg>
        </button>
      </div>
    </>
  );
};

export default GymMapComponent;

import React, { useCallback, useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '12px'
};

const center = {
  lat: 19.0760, // Default to Mumbai/India region
  lng: 72.8777
};

interface MapProps {
  gyms: any[];
  userLocation: { lat: number, lng: number } | null;
  onMarkerClick: (gymId: string) => void;
}

const GoogleMapComponent: React.FC<MapProps> = ({ gyms, userLocation, onMarkerClick }) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);

  const onLoad = useCallback(function callback(map: google.maps.Map) {
    const bounds = new window.google.maps.LatLngBounds();
    if (userLocation) {
      bounds.extend(userLocation);
    }
    gyms.forEach(gym => {
      if (gym.location && gym.location.lat) {
        bounds.extend(gym.location);
      }
    });
    if (gyms.length > 0 || userLocation) {
      map.fitBounds(bounds);
    }
    setMap(map);
  }, [gyms, userLocation]);

  const onUnmount = useCallback(function callback(map: google.maps.Map) {
    setMap(null);
  }, []);

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={12}
      onLoad={onLoad}
      onUnmount={onUnmount}
      options={{
        styles: [
          {
            "elementType": "geometry",
            "stylers": [{ "color": "#242f3e" }]
          },
          {
            "elementType": "labels.text.fill",
            "stylers": [{ "color": "#746855" }]
          },
          {
            "elementType": "labels.text.stroke",
            "stylers": [{ "color": "#242f3e" }]
          },
          // ... more dark mode styles
        ]
      }}
    >
      {userLocation && (
        <Marker
          position={userLocation}
          icon={{
            url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png"
          }}
          title="You are here"
        />
      )}
      {gyms.map(gym => (
        gym.location && gym.location.lat && (
          <Marker
            key={gym.id}
            position={{ lat: gym.location.lat, lng: gym.location.lng }}
            onClick={() => onMarkerClick(gym.id)}
            title={gym.name}
          />
        )
      ))}
    </GoogleMap>
  ) : (
    <div className="w-full h-[400px] bg-muted animate-pulse rounded-xl flex items-center justify-center">
      <p className="text-muted-foreground">Loading Map...</p>
    </div>
  );
};

export default React.memo(GoogleMapComponent);

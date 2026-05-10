/**
 * Geolocation Service
 * Handles browser geolocation and location-related utilities
 */

export interface LocationCoords {
  lat: number;
  lng: number;
}

export interface GeolocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

export type GeolocationStatus = 'idle' | 'loading' | 'success' | 'error' | 'denied';

export interface GeolocationResult {
  location: LocationCoords | null;
  status: GeolocationStatus;
  error: string | null;
}

/**
 * Get current user location using browser Geolocation API
 */
export const getCurrentLocation = (
  options: GeolocationOptions = {}
): Promise<GeolocationResult> => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({
        location: null,
        status: 'error',
        error: 'Geolocation not supported by browser',
      });
      return;
    }

    const defaultOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
      ...options,
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          location: {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          },
          status: 'success',
          error: null,
        });
      },
      (error) => {
        let errorMessage = 'Failed to get location';
        let status: GeolocationStatus = 'error';

        if (error.code === error.PERMISSION_DENIED) {
          errorMessage = 'Location permission denied';
          status = 'denied';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMessage = 'Location information unavailable';
        } else if (error.code === error.TIMEOUT) {
          errorMessage = 'Location request timed out';
        }

        resolve({
          location: null,
          status,
          error: errorMessage,
        });
      },
      defaultOptions
    );
  });
};

/**
 * Watch user location changes
 * Returns a watch ID that can be used to clear the watch later
 */
export const watchLocation = (
  onLocationChange: (location: LocationCoords) => void,
  onError: (error: string) => void,
  options: GeolocationOptions = {}
): number | null => {
  if (!navigator.geolocation) {
    onError('Geolocation not supported by browser');
    return null;
  }

  const defaultOptions = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 1000,
    ...options,
  };

  return navigator.geolocation.watchPosition(
    (position) => {
      onLocationChange({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      });
    },
    (error) => {
      let errorMessage = 'Failed to watch location';
      if (error.code === error.PERMISSION_DENIED) {
        errorMessage = 'Location permission denied';
      } else if (error.code === error.POSITION_UNAVAILABLE) {
        errorMessage = 'Location information unavailable';
      } else if (error.code === error.TIMEOUT) {
        errorMessage = 'Location request timed out';
      }
      onError(errorMessage);
    },
    defaultOptions
  );
};

/**
 * Clear a location watch
 */
export const clearLocationWatch = (watchId: number): void => {
  if (watchId && navigator.geolocation) {
    navigator.geolocation.clearWatch(watchId);
  }
};

/**
 * Request location permission (for checking if granted beforehand)
 */
export const checkLocationPermission = async (): Promise<boolean> => {
  if (!navigator.permissions || !navigator.permissions.query) {
    return false;
  }

  try {
    const result = await navigator.permissions.query({ name: 'geolocation' });
    return result.state === 'granted';
  } catch {
    return false;
  }
};

/**
 * Location Permission Handler Component
 * Displays helpful UI when location permission is denied
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, MapPin, RefreshCw } from 'lucide-react';
import { checkLocationPermission } from '@/services/geolocationService';

interface LocationPermissionProps {
  onPermissionGranted?: () => void;
  onRetry?: () => void;
  status: 'idle' | 'denied' | 'requesting' | 'granted';
}

const LocationPermissionHandler: React.FC<LocationPermissionProps> = ({
  onPermissionGranted,
  onRetry,
  status,
}) => {
  const [canRetry, setCanRetry] = useState(true);
  const [permissionStatus, setPermissionStatus] = useState<PermissionStatus | null>(null);

  useEffect(() => {
    checkLocationPermission().then((granted) => {
      if (granted) {
        onPermissionGranted?.();
      }
    });

    // Monitor permission changes
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        setPermissionStatus(result);

        result.addEventListener('change', () => {
          if (result.state === 'granted') {
            onPermissionGranted?.();
          }
        });
      });
    }
  }, [onPermissionGranted]);

  if (status !== 'denied') {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 mb-4"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1">
            Location Access Required
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            We need your location to show nearby gyms and calculate distances.
            Please enable location access in your browser settings.
          </p>

          <div className="space-y-2 text-xs text-muted-foreground mb-3 bg-background/50 rounded p-2">
            <p>
              <strong>To enable location:</strong>
            </p>
            <ol className="list-decimal list-inside space-y-1 ml-2">
              <li>Look for a location icon in your address bar</li>
              <li>Click it and select "Allow" or "Allow always"</li>
              <li>Refresh the page</li>
            </ol>
          </div>

          {canRetry && (
            <button
              onClick={() => {
                onRetry?.();
                setCanRetry(false);
                setTimeout(() => setCanRetry(true), 3000);
              }}
              disabled={!canRetry}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-3 py-1.5 rounded text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              <RefreshCw className="h-3 w-3" />
              {canRetry ? 'Try Again' : 'Please Wait...'}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default LocationPermissionHandler;

/**
 * Gym Details Card with Route Information
 * Shows distance, travel time, and action buttons
 */

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Navigation2,
  Phone,
  Share2,
  Bookmark,
  Star,
  DollarSign,
} from 'lucide-react';
import {
  calculateDistance,
  getRouteInfo,
  estimateTravelTime,
} from '@/services/routingService';

interface LocationCoords {
  lat: number;
  lng: number;
}

interface GymDetailsCardProps {
  gym: {
    id: string;
    name: string;
    address: string;
    location: LocationCoords;
    rating?: number;
    monthlyFee?: number;
    contactNumber?: string;
    openingHours?: string;
    closingHours?: string;
    image?: string;
    amenities?: string[];
  };
  userLocation: LocationCoords | null;
  onShowRoute?: () => void;
  onSave?: () => void;
  isSaved?: boolean;
  transport?: 'car' | 'foot' | 'bike';
}

const GymDetailsCard: React.FC<GymDetailsCardProps> = ({
  gym,
  userLocation,
  onShowRoute,
  onSave,
  isSaved = false,
  transport = 'car',
}) => {
  const routeInfo = useMemo(() => {
    if (!userLocation || !gym.location) return null;

    return getRouteInfo(userLocation, gym.location, transport);
  }, [userLocation, gym.location, transport]);

  const handleOpenDirections = () => {
    if (!gym.location) return;

    // Use OpenStreetMap directions
    const url = `https://www.openstreetmap.org/directions?engine=osrm_car&route=${userLocation?.lat}%2C${userLocation?.lng}%3B${gym.location.lat}%2C${gym.location.lng}`;
    window.open(url, '_blank');
  };

  const handleCallGym = () => {
    if (gym.contactNumber) {
      window.location.href = `tel:${gym.contactNumber}`;
    }
  };

  const handleShareGym = async () => {
    const shareText = `Check out ${gym.name} - ${gym.address}. Rating: ${gym.rating || 'N/A'}. ${window.location.href}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: gym.name,
          text: shareText,
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled share
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText);
      // You could show a toast notification here
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="bg-card border border-border/50 rounded-xl overflow-hidden shadow-lg"
    >
      {/* Header with Image */}
      <div className="relative h-48 w-full overflow-hidden">
        {gym.image && (
          <img
            src={gym.image}
            alt={gym.name}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />

        <div className="absolute top-3 right-3 flex gap-2">
          {gym.rating && (
            <div className="bg-black/50 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1">
              <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
              <span className="text-white text-xs font-bold">{gym.rating}</span>
            </div>
          )}
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <h2 className="font-bold text-white text-lg drop-shadow-md mb-1">
            {gym.name}
          </h2>
          {gym.address && (
            <p className="text-white/80 text-xs flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {gym.address}
            </p>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Route Info */}
        {routeInfo && (
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="font-semibold">{routeInfo.distance} km</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span className="font-semibold">~{routeInfo.duration} min</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Estimated by {transport}
            </p>
          </div>
        )}

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3">
          {gym.monthlyFee && (
            <div className="bg-secondary/50 rounded-lg p-2">
              <p className="text-xs text-muted-foreground mb-1">Monthly Fee</p>
              <p className="font-semibold text-primary flex items-center gap-1">
                <DollarSign className="h-3 w-3" />
                ₹{gym.monthlyFee}
              </p>
            </div>
          )}

          {gym.openingHours && (
            <div className="bg-secondary/50 rounded-lg p-2">
              <p className="text-xs text-muted-foreground mb-1">Hours</p>
              <p className="font-semibold text-sm">
                {gym.openingHours} - {gym.closingHours || '22:00'}
              </p>
            </div>
          )}
        </div>

        {/* Amenities */}
        {gym.amenities && gym.amenities.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-2">
              AMENITIES
            </p>
            <div className="flex flex-wrap gap-1">
              {gym.amenities.slice(0, 4).map((amenity, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                >
                  {amenity}
                </span>
              ))}
              {gym.amenities.length > 4 && (
                <span className="px-2 py-1 bg-secondary text-muted-foreground text-xs rounded-full">
                  +{gym.amenities.length - 4}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            onClick={handleOpenDirections}
            className="flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
          >
            <Navigation2 className="h-4 w-4" />
            Navigate
          </button>

          <button
            onClick={handleCallGym}
            disabled={!gym.contactNumber}
            className="flex items-center justify-center gap-2 bg-secondary text-foreground py-2 rounded-lg font-semibold text-sm hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Phone className="h-4 w-4" />
            Call
          </button>

          <button
            onClick={handleShareGym}
            className="flex items-center justify-center gap-2 border border-border rounded-lg py-2 text-foreground font-semibold text-sm hover:bg-secondary transition-colors col-span-1"
          >
            <Share2 className="h-4 w-4" />
            Share
          </button>

          <button
            onClick={onSave}
            className={`flex items-center justify-center gap-2 border rounded-lg py-2 font-semibold text-sm transition-colors col-span-1 ${
              isSaved
                ? 'bg-primary/20 border-primary text-primary'
                : 'border-border text-foreground hover:bg-secondary'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-primary' : ''}`} />
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default GymDetailsCard;

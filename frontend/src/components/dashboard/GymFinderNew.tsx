import React, { useState, useMemo, useEffect } from "react";
import { mockGyms, Gym } from "@/data/mockGyms";
import { FilterButton } from "@/components/dashboard/FormComponents";
import { MapPin, Star, Clock, DollarSign, Dumbbell, Users, Badge, ChevronDown, Lock, ImageIcon, Plus, Bookmark, X, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Map as MapIcon, List } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

// Import new map components
import GymMap from "./GymMap";
import GymDetailsCard from "./GymDetailsCard";
import LocationPermissionHandler from "./LocationPermissionHandler";
import MapLoadingSkeleton from "./MapLoadingSkeleton";
import { getCurrentLocation } from "@/services/geolocationService";
import { calculateDistance } from "@/services/routingService";

const GymFinder: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"distance" | "rating" | "price">("distance");
  const [expandedGym, setExpandedGym] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [gyms, setGyms] = useState<Gym[]>([]);
  const [savedGyms, setSavedGyms] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'denied' | 'requesting' | 'granted'>('idle');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedGym, setSelectedGym] = useState<string | null>(null);
  const [showRoute, setShowRoute] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  // Initialize geolocation
  React.useEffect(() => {
    const initLocation = async () => {
      setLocationStatus('requesting');
      const result = await getCurrentLocation();
      
      if (result.status === 'success' && result.location) {
        setUserLocation(result.location);
        setLocationStatus('granted');
      } else if (result.status === 'denied') {
        setLocationStatus('denied');
        toast({ 
          title: "Location Denied", 
          description: "Showing gyms from default location.",
          variant: "default"
        });
      } else {
        setLocationStatus('idle');
        toast({ 
          title: "Location Error", 
          description: result.error || "Could not get your location",
          variant: "destructive"
        });
      }
    };

    initLocation();
    fetchGyms();
  }, []);

  const fetchGyms = async () => {
    try {
      setLoading(true);
      const data = await apiRequest('/gyms', 'GET');
      
      // Map MongoDB _id to id for frontend compatibility
      const mappedGyms = data.map((g: any) => {
        let distance = g.distance || 0;
        if (userLocation && g.location) {
          distance = calculateDistance(
            userLocation,
            g.location
          );
        }
        return {
          ...g,
          id: g._id,
          distance: parseFloat(distance.toFixed(1)),
          reviews: g.reviews || Math.floor(Math.random() * 200),
          openingHours: g.openingHours || "06:00",
          closingHours: g.closingHours || "22:00",
          amenities: g.features || ["AC", "Cardio"],
          equipment: g.equipment || [],
          trainers: g.trainers || []
        };
      });
      setGyms(mappedGyms);
      
      if (user) {
        const savedData = await apiRequest('/gyms/saved', 'GET');
        setSavedGyms(savedData.map((g: any) => g._id));
      }
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to load gyms", 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleSaveGym = async (gymId: string) => {
    if (!user) {
      toast({ 
        title: "Authentication required", 
        description: "Please login to save gyms" 
      });
      return;
    }
    
    try {
      const result = await apiRequest(`/gyms/save/${gymId}`, 'POST');
      if (result.saved) {
        setSavedGyms(prev => [...prev, gymId]);
        toast({ 
          title: "Saved!", 
          description: "Gym added to your favorites" 
        });
      } else {
        setSavedGyms(prev => prev.filter(id => id !== gymId));
        toast({ 
          title: "Removed", 
          description: "Gym removed from favorites" 
        });
      }
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to update favorites", 
        variant: "destructive" 
      });
    }
  };

  const filters = [
    { label: "All", value: "All" },
    { label: "AC", value: "AC" },
    { label: "Pool", value: "Pool" },
    { label: "CrossFit", value: "CrossFit" },
    { label: "Within 10km", value: "under10km" },
    { label: "24/7", value: "24/7 Access" },
    { label: "Under ₹2000", value: "under2k" },
  ];

  const filteredAndSortedGyms = useMemo(() => {
    let filtered: Gym[] = gyms;

    if (activeFilter !== "All") {
      if (activeFilter === "under2k") {
        filtered = filtered.filter((gym) => gym.monthlyFee < 2000);
      } else if (activeFilter === "under10km") {
        filtered = filtered.filter((gym) => gym.distance <= 10);
      } else {
        filtered = filtered.filter((gym) =>
          gym.amenities.includes(activeFilter)
        );
      }
    }

    return filtered.sort((a, b) => {
      if (sortBy === "distance") return a.distance - b.distance;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price") return a.monthlyFee - b.monthlyFee;
      return 0;
    });
  }, [activeFilter, sortBy, gyms]);

  const selectedGymData = selectedGym 
    ? filteredAndSortedGyms.find((g) => g.id === selectedGym)
    : null;

  const handleRetryLocation = async () => {
    const result = await getCurrentLocation();
    if (result.status === 'success' && result.location) {
      setUserLocation(result.location);
      setLocationStatus('granted');
      fetchGyms();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border-b border-border/50 py-8"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="h-6 w-6 text-primary" />
                <h1 className="font-display text-3xl font-bold text-foreground tracking-wide">
                  FIND GYMS
                </h1>
              </div>
              <p className="text-muted-foreground ml-9">
                {filteredAndSortedGyms.length} gyms with equipment & trainers near you
              </p>
            </div>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative bg-primary/10 text-primary p-3 rounded-full hover:bg-primary/20 transition-all border border-primary/20 hover:scale-105"
            >
              <Bookmark className="h-6 w-6" />
              {savedGyms.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-lg">
                  {savedGyms.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Filters & Sort */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-card border-b border-border/50 py-6 sticky top-0 z-10"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div className="container mx-auto px-4">
          {/* Location permission handler */}
          <LocationPermissionHandler 
            status={locationStatus}
            onRetry={handleRetryLocation}
            onPermissionGranted={() => setLocationStatus('granted')}
          />

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
              Filter by Amenities
            </h3>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <FilterButton
                  key={filter.value}
                  label={filter.label}
                  isActive={activeFilter === filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-end sm:items-center justify-between gap-4">
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-2 uppercase tracking-wider">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "distance" | "rating" | "price")
                }
                className="bg-background border border-border/50 rounded-lg px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm w-full sm:w-auto"
              >
                <option value="distance">Nearest First</option>
                <option value="rating">Highest Rated</option>
                <option value="price">Price (Low to High)</option>
              </select>
            </div>

            <div className="flex bg-secondary p-1 rounded-xl border border-border/50">
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  viewMode === "list" ? "bg-primary text-primary-foreground shadow-lg" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <List className="h-4 w-4" />
                List
              </button>
              <button
                onClick={() => setViewMode("map")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  viewMode === "map" ? "bg-primary text-primary-foreground shadow-lg" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <MapIcon className="h-4 w-4" />
                Map
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Map View */}
      <AnimatePresence mode="wait">
        {viewMode === "map" && (
          <motion.div
            key="map-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="container mx-auto px-4 py-8"
          >
            {loading ? (
              <MapLoadingSkeleton />
            ) : userLocation && filteredAndSortedGyms.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="border border-border/50 rounded-2xl overflow-hidden shadow-2xl"
                  >
                    <GymMap 
                      gyms={filteredAndSortedGyms}
                      userLocation={userLocation}
                      onGymSelect={(id) => {
                        setSelectedGym(id);
                        setShowRoute(true);
                      }}
                      selectedGymId={selectedGym}
                      showRoute={showRoute}
                      routeToGym={showRoute ? selectedGym : null}
                    />
                  </motion.div>
                </div>

                {/* Gym Details Sidebar */}
                <div className="lg:col-span-1">
                  <AnimatePresence mode="wait">
                    {selectedGymData ? (
                      <GymDetailsCard
                        key={selectedGymData.id}
                        gym={selectedGymData}
                        userLocation={userLocation}
                        isSaved={savedGyms.includes(selectedGymData.id)}
                        onSave={() => toggleSaveGym(selectedGymData.id)}
                        transport="car"
                      />
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="bg-card border border-border/50 rounded-xl p-6 text-center"
                      >
                        <MapPin className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                        <p className="text-muted-foreground">Click on a gym marker to see details</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="text-center py-16">
                <AlertCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  No Gyms Found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters to find more options
                </p>
                <button
                  onClick={() => setActiveFilter("All")}
                  className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:bg-primary/90 transition-all"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gym List View */}
      {viewMode === "list" && (
        <div className="container mx-auto px-4 py-8">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 bg-muted rounded-xl animate-pulse" />
              ))}
            </div>
          ) : filteredAndSortedGyms.length > 0 ? (
            <div className="space-y-4">
              {filteredAndSortedGyms.map((gym, idx) => (
                <motion.div
                  key={gym.id}
                  id={gym.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-card border border-border/50 rounded-xl overflow-hidden hover:border-primary/50 transition-all"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  {/* Gym Header */}
                  <div className="p-0">
                    <button
                      onClick={() => setExpandedGym(expandedGym === gym.id ? null : gym.id)}
                      className="w-full text-left block focus:outline-none"
                    >
                      {/* Hero Image */}
                      <div className="relative h-56 w-full overflow-hidden">
                        <img 
                          src={gym.image} 
                          alt={gym.name} 
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
                        
                        <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                          {gym.rating >= 4.7 && (
                            <Badge className="bg-primary text-primary-foreground border-0 shadow-lg font-bold">⭐ Top Rated</Badge>
                          )}
                        </div>
                        
                        <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                          <div>
                            <h2 className="font-display text-2xl font-bold text-white tracking-wide mb-1.5 drop-shadow-md">
                              {gym.name}
                            </h2>
                            <p className="text-white/90 text-sm flex items-center gap-1.5 font-medium drop-shadow">
                              <MapPin className="h-4 w-4 text-primary" />
                              {gym.address}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-1.5 shadow-lg">
                              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                              <span className="text-white font-bold text-sm">{gym.rating}</span>
                              <span className="text-white/70 text-xs">({gym.reviews})</span>
                            </div>
                            <motion.div
                              animate={{ rotate: expandedGym === gym.id ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="bg-primary/90 text-primary-foreground p-1.5 rounded-lg backdrop-blur-md"
                            >
                              <ChevronDown className="h-5 w-5" />
                            </motion.div>
                          </div>
                        </div>
                      </div>

                      {/* Key Info Row */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 border-b border-border/50 bg-card">
                        <div className="flex items-center gap-3">
                          <div className="bg-primary/10 p-2 rounded-lg">
                            <MapPin className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Distance</p>
                            <p className="font-semibold text-foreground">{gym.distance} km</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="bg-primary/10 p-2 rounded-lg">
                            <DollarSign className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Monthly Fee</p>
                            <p className="font-semibold text-foreground">₹{gym.monthlyFee}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="bg-primary/10 p-2 rounded-lg">
                            <Clock className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Hours</p>
                            <p className="font-semibold text-foreground text-sm">{gym.openingHours} - {gym.closingHours}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="bg-primary/10 p-2 rounded-lg">
                            <Users className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Trainers</p>
                            <p className="font-semibold text-foreground text-sm">{gym.trainers.length} Certified</p>
                          </div>
                        </div>
                      </div>
                    </button>

                    {/* Amenities */}
                    <div className="px-6 pb-6 pt-4 bg-card">
                      <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Amenities</p>
                      <div className="flex flex-wrap gap-2">
                        {gym.amenities.slice(0, 4).map((amenity, idx) => (
                          <span key={idx} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                            {amenity}
                          </span>
                        ))}
                        {gym.amenities.length > 4 && (
                          <span className="px-3 py-1 bg-secondary text-muted-foreground rounded-full text-xs font-semibold">
                            +{gym.amenities.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {expandedGym === gym.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-border/50"
                    >
                      {/* Equipment Section */}
                      <div className="p-6 bg-background/50">
                        <div className="flex items-center gap-2 mb-4">
                          <Dumbbell className="h-5 w-5 text-primary" />
                          <h3 className="font-semibold text-foreground">Equipment</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {gym.equipment.map((equip, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-card rounded-lg border border-border/50">
                              <span className="text-foreground font-medium">{equip.name}</span>
                              <span className="text-primary font-bold">× {equip.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Trainers Section */}
                      <div className="p-6 border-t border-border/50">
                        <div className="flex items-center gap-2 mb-4">
                          <Users className="h-5 w-5 text-primary" />
                          <h3 className="font-semibold text-foreground">Certified Trainers</h3>
                        </div>
                        <div className="space-y-3">
                          {gym.trainers.map((trainer, idx) => (
                            <div key={idx} className="p-4 bg-card rounded-lg border border-border/50">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="font-semibold text-foreground">{trainer.name}</h4>
                                <span className="text-primary font-bold">{trainer.sessionFee}/session</span>
                              </div>
                              <p className="text-sm text-muted-foreground">📚 Specialization: {trainer.specialization}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="p-6 border-t border-border/50 flex flex-col sm:flex-row gap-3">
                        <button className="flex-1 bg-primary/10 border border-primary/30 text-primary font-bold py-3.5 rounded-lg hover:bg-primary/20 transition-all text-center flex items-center justify-center gap-2 group">
                          <Lock className="h-5 w-5 group-hover:scale-110 transition-transform" />
                          Unlock Premium for Call
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleSaveGym(gym.id); }}
                          className={`flex-1 border font-semibold py-3.5 rounded-lg transition-all ${
                            savedGyms.includes(gym.id)
                              ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                              : "border-border bg-secondary text-foreground hover:bg-secondary/80"
                          }`}
                        >
                          {savedGyms.includes(gym.id) ? "Saved ✓" : "Save Gym"}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                No Gyms Found
              </h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters to find more options
              </p>
              <button
                onClick={() => setActiveFilter("All")}
                className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:bg-primary/90 transition-all"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

export default GymFinder;

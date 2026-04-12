import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Star, Clock, Phone, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Gym {
  name: string;
  address: string;
  rating: number;
  distance: string;
  hours: string;
  phone: string;
  image: string;
  tags: string[];
}

const sampleGyms: Gym[] = [
  { name: "PowerHouse Fitness", address: "123 Main St, Downtown", rating: 4.8, distance: "0.5 km", hours: "5AM - 11PM", phone: "+1 555-0101", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600", tags: ["Weights", "Cardio", "Sauna"] },
  { name: "CrossFit Thunder", address: "456 Oak Ave", rating: 4.6, distance: "1.2 km", hours: "6AM - 10PM", phone: "+1 555-0102", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600", tags: ["CrossFit", "HIIT", "Open Gym"] },
  { name: "Zen Yoga Studio", address: "789 Peace Blvd", rating: 4.9, distance: "0.8 km", hours: "6AM - 9PM", phone: "+1 555-0103", image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600", tags: ["Yoga", "Meditation", "Pilates"] },
  { name: "Iron Temple Gym", address: "321 Steel Rd", rating: 4.7, distance: "1.5 km", hours: "24/7", phone: "+1 555-0104", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600", tags: ["Powerlifting", "Bodybuilding", "Personal Training"] },
  { name: "FitZone Express", address: "654 Quick Ln", rating: 4.4, distance: "2.0 km", hours: "5AM - 12AM", phone: "+1 555-0105", image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600", tags: ["Express Workouts", "Machines", "Group Classes"] },
  { name: "AquaFit Center", address: "987 Pool Way", rating: 4.5, distance: "2.3 km", hours: "6AM - 10PM", phone: "+1 555-0106", image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600", tags: ["Swimming", "Aqua Aerobics", "Spa"] },
];

const NearbyGyms = () => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState("");

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setLocationError("Location access denied. Showing sample gyms near you.")
      );
    }
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold flex items-center gap-3">
          <MapPin className="h-8 w-8 text-primary" />
          NEARBY <span className="text-primary">GYMS</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          {location
            ? `Showing gyms near your location (${location.lat.toFixed(2)}, ${location.lng.toFixed(2)})`
            : locationError || "Detecting your location..."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sampleGyms.map((gym, i) => (
          <motion.div
            key={gym.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary transition-colors group"
          >
            <div className="h-40 overflow-hidden">
              <img
                src={gym.image}
                alt={gym.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between">
                <h3 className="font-display text-lg font-bold">{gym.name}</h3>
                <div className="flex items-center gap-1 text-primary">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="text-sm font-semibold">{gym.rating}</span>
                </div>
              </div>
              <p className="text-muted-foreground text-sm mt-1 flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {gym.address} · {gym.distance}
              </p>
              <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {gym.hours}</span>
                <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {gym.phone}</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {gym.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <Button variant="outline" size="sm" className="mt-4 w-full font-display uppercase tracking-wider">
                <ExternalLink className="h-4 w-4 mr-2" /> View Details
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NearbyGyms;

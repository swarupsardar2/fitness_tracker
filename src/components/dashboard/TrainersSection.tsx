import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { Users, Star, Award, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface Trainer {
  id: string;
  name: string;
  specialty: string;
  bio: string | null;
  experience_years: number | null;
  rating: number | null;
  image_url: string | null;
  certifications: string[] | null;
}

const TrainersSection = () => {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("trainers")
      .select("*")
      .order("rating", { ascending: false })
      .then(({ data }) => {
        setTrainers(data || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold flex items-center gap-3">
          <Users className="h-8 w-8 text-primary" />
          OUR <span className="text-primary">TRAINERS</span>
        </h1>
        <p className="text-muted-foreground mt-1">Expert coaches ready to transform your fitness journey</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-6">
              <Skeleton className="h-48 w-full rounded-lg mb-4" />
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary transition-colors group"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={trainer.image_url || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400"}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold">{trainer.name}</h3>
                  {trainer.rating && (
                    <div className="flex items-center gap-1 text-primary">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-semibold">{trainer.rating}</span>
                    </div>
                  )}
                </div>
                <p className="text-primary text-sm font-medium mt-1">{trainer.specialty}</p>
                <p className="text-muted-foreground text-sm mt-2 line-clamp-2">{trainer.bio}</p>

                <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                  {trainer.experience_years && (
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {trainer.experience_years} yrs exp
                    </span>
                  )}
                </div>

                {trainer.certifications && trainer.certifications.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {trainer.certifications.map((cert) => (
                      <span key={cert} className="flex items-center gap-1 text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
                        <Award className="h-3 w-3" /> {cert}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrainersSection;

import React, { useState } from "react";
import { mockTrainers } from "@/data/mockTrainers";
import { TrainerCard } from "@/components/dashboard/Cards";
import { FormInput } from "@/components/dashboard/FormComponents";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const TrainerDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState<
    string | null
  >(null);
  const [sortBy, setSortBy] = useState<"rating" | "experience" | "price">(
    "rating"
  );
  const [trainers, setTrainers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  React.useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      setLoading(true);
      const data = await apiRequest('/trainers', 'GET');
      // Map MongoDB _id to id
      const mappedTrainers = data.map((t: any) => ({
        ...t,
        id: t._id
      }));
      setTrainers(mappedTrainers);
    } catch (error) {
      toast({ title: "Error", description: "Failed to load trainers", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  // Get unique specializations
  const specializations = Array.from(
    new Set(trainers.map((t) => t.specialization))
  );

  // Filter and sort
  const filteredTrainers = trainers
    .filter((trainer) => {
      const matchesSearch =
        trainer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trainer.specialization.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSpecialization =
        !selectedSpecialization ||
        trainer.specialization === selectedSpecialization;
      return matchesSearch && matchesSpecialization;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "experience") return b.experience - a.experience;
      if (sortBy === "price") return a.sessionFee - b.sessionFee;
      return 0;
    });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-6">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Expert Trainers
          </h1>
          <p className="text-muted-foreground">
            Find your perfect fitness trainer
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-card border-b border-border py-6 sticky top-0 z-10">
        <div className="container mx-auto px-4">
          {/* Search */}
          <div className="mb-6">
            <FormInput
              placeholder="Search trainers by name or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filter & Sort */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Specialization Filter */}
            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                SPECIALIZATION
              </label>
              <Select 
                value={selectedSpecialization || "all"} 
                onValueChange={(val) => setSelectedSpecialization(val === "all" ? null : val)}
              >
                <SelectTrigger className="w-full bg-input border border-border rounded-lg px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary h-[42px]">
                  <SelectValue placeholder="All Specializations" />
                </SelectTrigger>
                <SelectContent side="bottom" position="popper" className="max-h-[300px]">
                  <SelectItem value="all">All Specializations</SelectItem>
                  {specializations.map((spec) => (
                    <SelectItem key={spec} value={spec}>
                      {spec}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                SORT BY
              </label>
              <Select 
                value={sortBy} 
                onValueChange={(val: "rating" | "experience" | "price") => setSortBy(val)}
              >
                <SelectTrigger className="w-full bg-input border border-border rounded-lg px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary h-[42px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent side="bottom" position="popper">
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="experience">Most Experience</SelectItem>
                  <SelectItem value="price">Most Affordable</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Trainers Grid */}
      <div className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
            <p className="text-muted-foreground font-medium">Finding the best trainers for you...</p>
          </div>
        ) : filteredTrainers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrainers.map((trainer) => (
              <TrainerCard key={trainer.id} {...trainer} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">👤</div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">
              No Trainers Found
            </h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedSpecialization(null);
              }}
              className="bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition-all"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainerDirectory;

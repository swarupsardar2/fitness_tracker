import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { MapPin, Users, Salad, Dumbbell, TrendingUp, Flame } from "lucide-react";

interface Props {
  onNavigate: (section: string) => void;
}

const quickActions = [
  { id: "gyms", label: "Find Gyms", icon: MapPin, color: "from-orange-500 to-red-500" },
  { id: "trainers", label: "Trainers", icon: Users, color: "from-blue-500 to-cyan-500" },
  { id: "diet", label: "AI Diet Plan", icon: Salad, color: "from-green-500 to-emerald-500" },
  { id: "workouts", label: "Workouts", icon: Dumbbell, color: "from-purple-500 to-pink-500" },
  { id: "progress", label: "Track Progress", icon: TrendingUp, color: "from-yellow-500 to-orange-500" },
];

const DashboardHome = ({ onNavigate }: Props) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .single()
      .then(({ data }) => setProfile(data));
  }, [user]);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <Flame className="h-8 w-8 text-primary" />
          <div>
            <h1 className="font-display text-3xl font-bold">
              {greeting()}, <span className="text-primary">{profile?.full_name || "Athlete"}</span>
            </h1>
            <p className="text-muted-foreground">Ready to crush your goals today?</p>
          </div>
        </div>
      </motion.div>

      {/* Quick stats */}
      {profile?.fitness_goal && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-muted-foreground text-xs uppercase tracking-wider">Goal</p>
            <p className="font-display text-lg font-bold mt-1 capitalize">{profile.fitness_goal}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-muted-foreground text-xs uppercase tracking-wider">Weight</p>
            <p className="font-display text-lg font-bold mt-1">{profile.weight_kg ? `${profile.weight_kg} kg` : "Not set"}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-muted-foreground text-xs uppercase tracking-wider">Activity</p>
            <p className="font-display text-lg font-bold mt-1 capitalize">{profile.activity_level || "Not set"}</p>
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div>
        <h2 className="font-display text-xl font-bold mb-4">QUICK ACTIONS</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {quickActions.map((action, i) => (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onNavigate(action.id)}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-colors text-center group"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${action.color} mb-3 group-hover:scale-110 transition-transform`}>
                <action.icon className="h-6 w-6 text-white" />
              </div>
              <p className="font-display text-sm font-semibold">{action.label}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Motivational quote */}
      <div className="bg-card border border-border rounded-xl p-6 text-center" style={{ boxShadow: "var(--shadow-glow)" }}>
        <p className="font-display text-xl md:text-2xl font-bold text-primary italic">
          "The only bad workout is the one that didn't happen."
        </p>
        <p className="text-muted-foreground text-sm mt-2">— Unknown</p>
      </div>
    </div>
  );
};

export default DashboardHome;

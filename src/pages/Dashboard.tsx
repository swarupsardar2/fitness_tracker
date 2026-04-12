import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHome from "@/components/dashboard/DashboardHome";
import NearbyGyms from "@/components/dashboard/NearbyGyms";
import TrainersSection from "@/components/dashboard/TrainersSection";
import DietPlanner from "@/components/dashboard/DietPlanner";
import WorkoutPlanner from "@/components/dashboard/WorkoutPlanner";
import ProgressTracker from "@/components/dashboard/ProgressTracker";
import ProfileSettings from "@/components/dashboard/ProfileSettings";

const sections = ["home", "gyms", "trainers", "diet", "workouts", "progress", "profile"] as const;
type Section = typeof sections[number];

const Dashboard = () => {
  const { user, loading } = useAuth();
  const [activeSection, setActiveSection] = useState<Section>("home");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;

  const renderSection = () => {
    switch (activeSection) {
      case "home": return <DashboardHome onNavigate={setActiveSection} />;
      case "gyms": return <NearbyGyms />;
      case "trainers": return <TrainersSection />;
      case "diet": return <DietPlanner />;
      case "workouts": return <WorkoutPlanner />;
      case "progress": return <ProgressTracker />;
      case "profile": return <ProfileSettings />;
      default: return <DashboardHome onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar active={activeSection} onNavigate={setActiveSection} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 md:p-8 max-w-6xl mx-auto">
          {renderSection()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

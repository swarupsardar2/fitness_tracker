import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Dumbbell, Users, Zap, Apple, Pill, Camera, Menu, X, LogOut, ChevronRight, MessageCircle, Utensils } from "lucide-react";
import logo from "@/assets/logo.png";
import GymFinder from "./GymFinder";
import TrainerDirectory from "./TrainerDirectory";
import AIWorkoutPlanner from "./AIWorkoutPlanner";
import AIDietChartGenerator from "./AIDietChartGenerator";
import SupplementMarketplace from "./SupplementMarketplace";
import CameraAI from "./CameraAI";
import AIChat from "./AIChat";
import HealthMetrics from "./HealthMetrics";
import ProfileSettings from "./ProfileSettings";
import FoodTracker from "./FoodTracker";
import { Activity, UserCircle, Crown, CreditCard, ShieldCheck } from "lucide-react";

type PageType =
  | "gym"
  | "trainers"
  | "workout"
  | "diet"
  | "supplements"
  | "camera"
  | "ai-chat"
  | "health-metrics"
  | "profile"
  | "food-tracker";

interface NavigationItem {
  id: PageType;
  label: string;
  icon: React.ReactNode;
  shortLabel: string;
}

const navigationItems: NavigationItem[] = [
  { id: "gym", label: "Gym Finder", icon: <Dumbbell className="h-5 w-5" />, shortLabel: "Gyms" },
  { id: "trainers", label: "Trainers", icon: <Users className="h-5 w-5" />, shortLabel: "Trainers" },
  { id: "workout", label: "Workout", icon: <Zap className="h-5 w-5" />, shortLabel: "Workout" },
  { id: "diet", label: "Diet Plan", icon: <Apple className="h-5 w-5" />, shortLabel: "Diet" },
  { id: "food-tracker", label: "Food Log", icon: <Utensils className="h-5 w-5" />, shortLabel: "Food" },
  { id: "supplements", label: "Supplements", icon: <Pill className="h-5 w-5" />, shortLabel: "Supp" },
  { id: "camera", label: "Camera AI", icon: <Camera className="h-5 w-5" />, shortLabel: "Camera" },
  { id: "ai-chat", label: "AI Coach", icon: <MessageCircle className="h-5 w-5" />, shortLabel: "Coach" },
];

const DashboardHome: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>("gym");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleLogout = () => {
    signOut();
    navigate("/");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "gym":
        return <GymFinder />;
      case "trainers":
        return <TrainerDirectory />;
      case "workout":
        return <AIWorkoutPlanner />;
      case "diet":
        return <AIDietChartGenerator />;
      case "supplements":
        return <SupplementMarketplace />;
      case "camera":
        return <CameraAI />;
      case "ai-chat":
        return <AIChat />;
      case "health-metrics":
        return <HealthMetrics />;
      case "profile":
        return <ProfileSettings />;
      case "food-tracker":
        return <FoodTracker />;
      default:
        return <GymFinder />;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`fixed md:relative z-40 md:z-30 h-screen bg-card border-r border-border/50 transition-all duration-300 flex flex-col ${
          sidebarOpen ? "w-72" : "w-0 md:w-20"
        } overflow-hidden`}
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        {/* Logo & User Info */}
        <div className={`border-b border-border/50 p-6 ${sidebarOpen ? "visible" : "md:hidden"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-20 h-20 rounded-lg flex items-center justify-center overflow-hidden">
              <img src={logo} alt="IronForge Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-foreground tracking-wide">
                IronForge
              </h1>
              <p className="text-xs text-muted-foreground">Pro</p>
            </div>
          </div>
          
          {sidebarOpen && (
            <div className="mt-4 p-3 rounded-lg bg-primary/10 border border-primary/30">
              <p className="font-semibold text-sm text-foreground truncate">
                {user?.fullName || "User"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user?.email}
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className={`flex-1 p-4 space-y-2 ${sidebarOpen ? "visible" : "md:visible"}`}>
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                currentPage === item.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "text-foreground hover:bg-secondary/50 hover:text-primary"
              }`}
            >
              <span className={currentPage === item.id ? "text-primary-foreground" : "group-hover:text-primary"}>
                {item.icon}
              </span>
              {sidebarOpen && (
                <>
                  <span className="font-semibold text-sm flex-1 text-left">{item.label}</span>
                  {currentPage === item.id && (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </>
              )}
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <div className={`border-t border-border/50 p-4 ${sidebarOpen ? "visible" : "md:visible"}`}>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-all group"
          >
            <LogOut className="h-5 w-5 group-hover:scale-110 transition-transform" />
            {sidebarOpen && <span className="font-semibold text-sm flex-1 text-left">Logout</span>}
          </button>
        </div>

        {/* Collapse Button (Desktop Only) */}
        {sidebarOpen && (
          <div className="hidden md:flex border-t border-border/50 p-4 justify-end">
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 hover:bg-secondary/50 rounded-lg transition-all text-muted-foreground hover:text-foreground"
              title="Collapse sidebar"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </aside>

      {/* Mobile Toggle Button (when sidebar closed) */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden fixed bottom-6 right-6 z-50 p-3 rounded-lg bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all"
        >
          <Menu className="h-6 w-6" />
        </button>
      )}

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-30"
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Universal Header (Desktop & Mobile) */}
        <div className="bg-card border-b border-border/50 p-4 flex items-center justify-between sticky top-0 z-20" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="flex items-center gap-3">
            {!sidebarOpen && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 hover:bg-secondary/50 rounded-lg transition-all"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
            <div className={!sidebarOpen ? "" : "hidden md:block"}>
              <p className="text-xs text-muted-foreground">Current Page</p>
              <h2 className="font-display font-bold text-foreground capitalize">
                {navigationItems.find((item) => item.id === currentPage)?.label || currentPage.replace("-", " ")}
              </h2>
            </div>
          </div>

          {/* Profile Section (Top Corner) */}
          <div className="relative group">
            <button className="flex items-center gap-2 p-1 pr-4 rounded-full border border-border/50 bg-background hover:bg-secondary/50 transition-all focus:outline-none">
               <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                 <UserCircle className="h-5 w-5 text-primary" />
               </div>
               <div className="text-left hidden md:block">
                 <span className="text-sm font-semibold block leading-none mb-1">{user?.fullName || "User"}</span>
                 <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold text-primary">Pro Plan</span>
               </div>
               <ChevronRight className="h-4 w-4 text-muted-foreground hidden md:block group-hover:rotate-90 transition-transform" />
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-72 bg-card border border-border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="p-4 border-b border-border/50">
                <p className="font-bold text-foreground text-lg">{user?.fullName || "User"}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
              
              <div className="p-2">
                <div className="px-2 py-3">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Current Plan</p>
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-primary" />
                      <div>
                        <span className="text-sm font-bold text-primary block leading-none mb-1">IronForge Pro</span>
                        <span className="text-[10px] text-muted-foreground">Renews in 14 days</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold bg-primary text-primary-foreground px-2 py-1 rounded-full uppercase tracking-wider">Active</span>
                  </div>
                </div>
                
                <div className="border-t border-border/50 my-1"></div>

                <button onClick={() => setCurrentPage("profile")} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary/50 rounded-lg transition-colors mt-1">
                  <UserCircle className="h-4 w-4 text-muted-foreground" />
                  Profile Settings
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary/50 rounded-lg transition-colors">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  Billing & Subscriptions
                </button>
                <button onClick={() => navigate("/admin")} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors border border-primary/20 mt-1">
                  <ShieldCheck className="h-4 w-4" />
                  Admin Portal
                </button>
              </div>
              
              <div className="p-2 border-t border-border/50">
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          {renderPage()}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;

import React from "react";
import { Droplets, Moon, Coffee, HeartPulse, ShieldAlert, Timer, Zap, Target } from "lucide-react";

interface EssentialItem {
  icon: React.ReactNode;
  title: string;
  text: string;
}

interface HealthEssentialsProps {
  type: "diet" | "workout";
}

const HealthEssentials: React.FC<HealthEssentialsProps> = ({ type }) => {
  const dietEssentials: EssentialItem[] = [
    {
      icon: <Droplets className="h-6 w-6 text-blue-500" />,
      title: "Hydration",
      text: "Drink 3.5 - 4 Liters of water daily for optimal digestion and skin health.",
    },
    {
      icon: <Moon className="h-6 w-6 text-indigo-400" />,
      title: "Mindful Eating",
      text: "Chew slowly and listen to your satiety cues to avoid overeating.",
    },
    {
      icon: <Coffee className="h-6 w-6 text-amber-700" />,
      title: "Meal Timing",
      text: "Try to keep your meal timings consistent to regulate your metabolism.",
    },
    {
      icon: <ShieldAlert className="h-6 w-6 text-red-500" />,
      title: "Hidden Sugars",
      text: "Watch out for sauces and processed snacks that contain hidden calories.",
    },
  ];

  const workoutEssentials: EssentialItem[] = [
    {
      icon: <Zap className="h-6 w-6 text-yellow-500" />,
      title: "Warm Up",
      text: "Never skip your 5-10 min dynamic warm-up to prepare your joints.",
    },
    {
      icon: <Target className="h-6 w-6 text-red-500" />,
      title: "Form First",
      text: "Focus on perfect technique before increasing weight to prevent injury.",
    },
    {
      icon: <Timer className="h-6 w-6 text-green-500" />,
      title: "Rest Periods",
      text: "Stick to the prescribed rest times to maintain the intended intensity.",
    },
    {
      icon: <HeartPulse className="h-6 w-6 text-pink-500" />,
      title: "Cool Down",
      text: "End your session with static stretching to improve flexibility.",
    },
  ];

  const essentials = type === "diet" ? dietEssentials : workoutEssentials;

  return (
    <div className="mt-12 bg-card border border-border rounded-2xl p-8 shadow-inner">
      <h3 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
        <ShieldAlert className="h-6 w-6 text-primary" />
        {type === "diet" ? "Nutrition Essentials" : "Training Essentials"}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {essentials.map((item, idx) => (
          <div key={idx} className="bg-background/50 border border-border p-5 rounded-xl hover:scale-105 transition-all">
            <div className="mb-3">{item.icon}</div>
            <h4 className="font-bold text-foreground mb-1">{item.title}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthEssentials;

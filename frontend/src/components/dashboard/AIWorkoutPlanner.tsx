import React, { useState } from "react";
import { WorkoutPlan } from "@/data/mockWorkouts";
import { FormInput, FormSelect, ChatMessage } from "@/components/dashboard/FormComponents";
import { Badge } from "@/components/dashboard/FormComponents";
import { apiRequest } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles, Send, Download, RefreshCw, Trophy, Dumbbell } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import HealthEssentials from "./HealthEssentials";

const AIWorkoutPlanner: React.FC = () => {
  const [step, setStep] = useState<"form" | "plan">("form");
  const [workoutPlan, setWorkoutPlan] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<any[]>([
    { text: "Hi! I'm your AI fitness coach. How can I help you with your workout today?", sender: "ai" },
  ]);
  const [chatInput, setChatInput] = useState("");
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    age: "",
    gender: "Male",
    weight: "",
    height: "",
    experienceLevel: "Beginner",
    goal: "Muscle Gain",
    trainingDays: "4",
    equipment: "Full Gym"
  });

  React.useEffect(() => {
    loadExistingPlan();
  }, []);

  const loadExistingPlan = async () => {
    try {
      setLoading(true);
      const data = await apiRequest('/workout', 'GET');
      if (data && data.weeklySchedule) {
        setWorkoutPlan(data);
        setStep("plan");
      }
    } catch (error) {
      console.error("Failed to load workout plan");
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGeneratePlan = async () => {
    if (!formData.age || !formData.weight || !formData.height) {
      toast({ title: "Missing Info", description: "Please fill in all physical details." });
      return;
    }

    try {
      setLoading(true);
      const data = await apiRequest('/workout/generate', 'POST', formData);
      setWorkoutPlan(data);
      setStep("plan");
      toast({ title: "Plan Ready!", description: "Your custom routine has been generated." });
    } catch (error) {
      toast({ title: "AI Error", description: "Failed to generate plan.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (chatInput.trim() && !chatLoading) {
      const msg = chatInput.trim();
      setChatMessages(prev => [...prev, { text: msg, sender: "user" }]);
      setChatInput("");
      setChatLoading(true);

      try {
        const history = chatMessages.map(m => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.text
        }));

        const data = await apiRequest('/workout/chat', 'POST', {
          currentPlan: workoutPlan,
          message: msg,
          chatHistory: history
        });

        setChatMessages(prev => [...prev, { text: data.message, sender: "ai" }]);
        if (data.updatedPlan) {
          setWorkoutPlan(data.updatedPlan);
          toast({ title: "Routine Updated", description: "Your coach has adjusted your plan." });
        }
      } catch (error) {
        toast({ title: "Error", description: "Chat failed.", variant: "destructive" });
      } finally {
        setChatLoading(false);
      }
    }
  };

  const handleDownloadPDF = () => {
    if (!workoutPlan) return;
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text("IronForge AI Workout Plan", 20, 20);
    
    let yPos = 30;
    const schedule = workoutPlan.weeklySchedule || workoutPlan.weekly_schedule;
    
    schedule.forEach((day: any) => {
      autoTable(doc, {
        startY: yPos,
        head: [[`${day.day}: ${day.focus}`, 'Sets', 'Reps', 'Rest']],
        body: day.exercises.map((ex: any) => [ex.name, ex.sets, ex.reps, ex.rest]),
        theme: 'striped',
        headStyles: { fillColor: [255, 107, 0] }
      });
      yPos = (doc as any).lastAutoTable.finalY + 10;
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
    });

    doc.save("IronForge_Workout_Plan.pdf");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-6 shadow-sm">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Trophy className="h-8 w-8 text-primary" />
            AI Workout Planner
          </h1>
          <p className="text-muted-foreground">Expert training routines designed specifically for you</p>
        </div>
      </div>

      {step === "form" && (
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">Build Your Strength Profile</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput label="Age" name="age" type="number" value={formData.age} onChange={handleFormChange} placeholder="25" />
                <FormSelect
                  label="Gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleFormChange}
                  options={[{ value: "Male", label: "Male" }, { value: "Female", label: "Female" }]}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput label="Weight (kg)" name="weight" type="number" value={formData.weight} onChange={handleFormChange} placeholder="70" />
                <FormInput label="Height (cm)" name="height" type="number" value={formData.height} onChange={handleFormChange} placeholder="175" />
              </div>

              <FormSelect
                label="Fitness Level"
                name="experienceLevel"
                value={formData.experienceLevel}
                onChange={handleFormChange}
                options={[
                  { value: "Beginner", label: "Beginner (New to lifting)" },
                  { value: "Intermediate", label: "Intermediate (1-2 years)" },
                  { value: "Advanced", label: "Advanced (3+ years)" }
                ]}
              />

              <FormSelect
                label="Primary Goal"
                name="goal"
                value={formData.goal}
                onChange={handleFormChange}
                options={[
                  { value: "Muscle Gain", label: "Muscle Gain" },
                  { value: "Fat Loss", label: "Fat Loss" },
                  { value: "Strength", label: "Pure Strength" },
                  { value: "Endurance", label: "Endurance" }
                ]}
              />

              <button
                onClick={handleGeneratePlan}
                disabled={loading}
                className="w-full bg-primary text-primary-foreground font-display font-semibold py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 mt-4 shadow-lg"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Dumbbell className="h-5 w-5" />}
                {loading ? "AI is Designing Your Routine..." : "Generate AI Routine"}
              </button>
            </div>
          </div>
        </div>
      )}

      {step === "plan" && workoutPlan && (
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Plan Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="font-display text-3xl font-bold text-foreground">{workoutPlan.planName || "Your Custom Routine"}</h2>
                    <p className="text-primary font-medium">{workoutPlan.goal}</p>
                  </div>
                  <button
                    onClick={handleDownloadPDF}
                    className="p-3 bg-secondary rounded-xl hover:bg-secondary/80 transition-all text-foreground flex items-center gap-2"
                  >
                    <Download className="h-5 w-5" />
                    PDF
                  </button>
                </div>

                <div className="bg-primary/5 rounded-xl p-6 mb-8 border border-primary/10">
                  <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Coach's Overview
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">{workoutPlan.summary}</p>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => {
                      if(window.confirm("Changing data will erase this plan. Proceed?")) setStep("form");
                    }}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all font-medium"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Reset & Change Data
                  </button>
                </div>
              </div>

              {/* Workout Days */}
              <div className="space-y-6">
                {(workoutPlan.weeklySchedule || workoutPlan.weekly_schedule).map((day: any, idx: number) => (
                  <div key={idx} className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
                    <div className="bg-primary/10 border-b border-border p-6 flex justify-between items-center">
                      <h3 className="font-display text-xl font-bold text-foreground">Day {idx + 1}: {day.day}</h3>
                      <Badge label={day.focus} />
                    </div>
                    <div className="p-8">
                      <div className="space-y-6">
                        {day.exercises.map((ex: any, i: number) => (
                          <div key={i} className="border-l-4 border-primary pl-6">
                            <h4 className="font-bold text-foreground text-xl mb-1">{ex.name}</h4>
                            <div className="flex gap-4 text-sm font-medium">
                              <span className="text-primary">{ex.sets} Sets</span>
                              <span className="text-primary">{ex.reps} Reps</span>
                              <span className="text-muted-foreground">{ex.rest} Rest</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <HealthEssentials type="workout" />
            </div>

            {/* Right Column: Sidebar Chat */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-6 flex flex-col h-[700px] shadow-2xl sticky top-8">
                <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                  <div className="bg-primary/20 p-2 rounded-lg text-primary">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-foreground">AI Fitness Coach</h2>
                    <p className="text-xs text-green-500 flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Online
                    </p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2 custom-scrollbar">
                  {chatMessages.map((msg: any, idx: number) => (
                    <ChatMessage
                      key={idx}
                      message={msg.text}
                      sender={msg.sender}
                      timestamp={new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    />
                  ))}
                  {chatLoading && (
                    <div className="flex justify-start">
                      <div className="bg-secondary rounded-lg p-3 animate-pulse">
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Ask Coach to modify..."
                    className="flex-1 bg-input border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={chatLoading}
                    className="bg-primary text-primary-foreground p-3 rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIWorkoutPlanner;

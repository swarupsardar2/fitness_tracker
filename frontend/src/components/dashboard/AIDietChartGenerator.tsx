import React, { useState } from "react";
import { FormInput, FormSelect, ChatMessage } from "@/components/dashboard/FormComponents";
import { Badge } from "@/components/dashboard/FormComponents";
import { apiRequest } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles, Send, Download, RefreshCw, Apple, Utensils } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import HealthEssentials from "./HealthEssentials";

const AIDietChartGenerator: React.FC = () => {
  const [step, setStep] = useState<"form" | "plan">("form");
  const [dietPlan, setDietPlan] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<any[]>([
    { text: "Hello! I'm your AI Nutritionist. How can I help you with your diet today?", sender: "ai" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    age: "",
    gender: "Male",
    weight: "",
    height: "",
    dietType: "Non-Veg",
    goal: "Muscle Gain",
    allergies: "",
  });

  React.useEffect(() => {
    loadExistingPlan();
  }, []);

  const loadExistingPlan = async () => {
    try {
      setLoading(true);
      const data = await apiRequest('/diet', 'GET');
      if (data) {
        setDietPlan(data);
        setStep("plan");
      }
    } catch (error) {
      console.error("Failed to load diet plan");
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
      toast({ title: "Missing Info", description: "Please fill in your physical details." });
      return;
    }

    try {
      setLoading(true);
      const data = await apiRequest('/diet/generate', 'POST', formData);
      setDietPlan(data);
      setStep("plan");
      toast({ title: "Plan Ready!", description: "Your AI nutritionist has designed your menu." });
    } catch (error) {
      toast({ title: "AI Error", description: "Failed to create diet chart.", variant: "destructive" });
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

        const data = await apiRequest('/diet/chat', 'POST', {
          currentPlan: dietPlan,
          message: msg,
          chatHistory: history
        });

        setChatMessages(prev => [...prev, { text: data.message, sender: "ai" }]);
        if (data.updatedPlan) {
          setDietPlan(data.updatedPlan);
          toast({ title: "Diet Updated", description: "Your chart has been adjusted." });
        }
      } catch (error) {
        toast({ title: "Error", description: "Chat failed.", variant: "destructive" });
      } finally {
        setChatLoading(false);
      }
    }
  };

  const handleDownloadPDF = () => {
    if (!dietPlan) return;
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text("IronForge AI Diet Plan", 20, 20);
    doc.setFontSize(14);
    doc.text(`Daily Calories: ${dietPlan.macros.calories} | Protein: ${dietPlan.macros.protein}`, 20, 30);
    
    autoTable(doc, {
      startY: 40,
      head: [['Meal', 'Time', 'Items', 'Calories']],
      body: dietPlan.dailyMenu.map((m: any) => [m.meal, m.time, m.items.join(', '), m.calories]),
      theme: 'grid',
      headStyles: { fillColor: [74, 222, 128] }
    });
    
    doc.save("IronForge_Diet_Plan.pdf");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-6 shadow-sm">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Utensils className="h-8 w-8 text-primary" />
            AI Diet Chart Generator
          </h1>
          <p className="text-muted-foreground">Personalized nutrition plans tailored to your body and goals</p>
        </div>
      </div>

      {step === "form" && (
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
              <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Apple className="h-6 w-6 text-primary" />
                Create Your Diet Plan
              </h2>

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
                label="Diet Type"
                name="dietType"
                value={formData.dietType}
                onChange={handleFormChange}
                options={[
                  { value: "Veg", label: "Vegetarian" },
                  { value: "Non-Veg", label: "Non-Vegetarian" },
                  { value: "Vegan", label: "Vegan" },
                  { value: "Keto", label: "Keto" },
                  { value: "Paleo", label: "Paleo" }
                ]}
              />

              <FormSelect
                label="Fitness Goal"
                name="goal"
                value={formData.goal}
                onChange={handleFormChange}
                options={[
                  { value: "Muscle Gain", label: "Muscle Gain" },
                  { value: "Fat Loss", label: "Fat Loss" },
                  { value: "Weight Maintenance", label: "Weight Maintenance" },
                  { value: "Athletic Performance", label: "Athletic Performance" }
                ]}
              />

              <FormInput
                label="Allergies (Optional)"
                name="allergies"
                value={formData.allergies}
                onChange={handleFormChange}
                placeholder="e.g., Nuts, Dairy, Gluten"
              />

              <button
                onClick={handleGeneratePlan}
                disabled={loading}
                className="w-full bg-primary text-primary-foreground font-display font-semibold py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 mt-4 shadow-lg"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Utensils className="h-5 w-5" />}
                {loading ? "AI is Crafting Your Diet..." : "Generate AI Diet Chart"}
              </button>
            </div>
          </div>
        </div>
      )}

      {step === "plan" && dietPlan && (
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Plan Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="font-display text-3xl font-bold text-foreground">{dietPlan.planName}</h2>
                    <p className="text-primary font-medium">Personalized Nutrition Breakdown</p>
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
                    Nutritionist's Note
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">{dietPlan.summary}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-secondary/50 rounded-xl p-4 border border-border">
                    <p className="text-muted-foreground text-xs uppercase font-bold mb-1">Calories</p>
                    <p className="text-primary font-bold text-xl">{dietPlan.macros.calories}</p>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-4 border border-border">
                    <p className="text-muted-foreground text-xs uppercase font-bold mb-1">Protein</p>
                    <p className="text-primary font-bold text-xl">{dietPlan.macros.protein}</p>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-4 border border-border">
                    <p className="text-muted-foreground text-xs uppercase font-bold mb-1">Carbs</p>
                    <p className="text-primary font-bold text-xl">{dietPlan.macros.carbs}</p>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-4 border border-border">
                    <p className="text-muted-foreground text-xs uppercase font-bold mb-1">Fats</p>
                    <p className="text-primary font-bold text-xl">{dietPlan.macros.fats}</p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => {
                      if(window.confirm("Changing your data will erase the current diet chart. Proceed?")) setStep("form");
                    }}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all font-medium"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Reset & Change Data
                  </button>
                </div>
              </div>

              {/* Daily Menu */}
              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
                <div className="bg-primary/10 border-b border-border p-6 flex items-center gap-2">
                  <Utensils className="h-6 w-6 text-primary" />
                  <h3 className="font-display text-xl font-bold text-foreground">Your Daily Menu</h3>
                </div>
                <div className="p-8">
                  <div className="space-y-8">
                    {dietPlan.dailyMenu.map((meal: any, idx: number) => (
                      <div key={idx} className="border-l-4 border-primary pl-6 py-1">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-bold text-foreground text-xl">{meal.meal} • {meal.time}</h4>
                          <Badge label={`${meal.calories} kcal`} />
                        </div>
                        <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                          {meal.items.map((item: string, i: number) => (
                            <li key={i} className="text-lg">{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <HealthEssentials type="diet" />
            </div>

            {/* Right Column: AI Chat */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-6 flex flex-col h-[700px] shadow-2xl sticky top-8">
                <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                  <div className="bg-primary/20 p-2 rounded-lg text-primary">
                    <Apple className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-foreground">AI Nutrition Coach</h2>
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

export default AIDietChartGenerator;

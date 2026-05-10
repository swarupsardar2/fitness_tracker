import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { Salad, Sparkles, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const DietPlanner = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [savedPlans, setSavedPlans] = useState<any[]>([]);
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);
  const [form, setForm] = useState({
    goal: "weight_loss",
    calories: "2000",
    meals: "3",
    restrictions: "",
    weight: "",
    activityLevel: "moderate",
  });

  // Load mock saved plans from localStorage
  const loadMockPlans = () => {
    const plans = localStorage.getItem("mockDietPlans");
    setSavedPlans(plans ? JSON.parse(plans) : []);
  };

  const init = () => {
    loadMockPlans();
  };

  if (savedPlans.length === 0) init();

  const generatePlan = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(r => setTimeout(r, 500));
      // Mock AI plan generation
      const mockPlan = {
        goal: form.goal,
        calories: parseInt(form.calories),
        meals: parseInt(form.meals),
        days: [
          { day: "Monday", meals: [{name: "Oatmeal", cal: 300}, {name: "Chicken Rice", cal: 600}] },
          { day: "Tuesday", meals: [{name: "Eggs Toast", cal: 350}, {name: "Fish Broccoli", cal: 550}] },
        ]
      };
      setGeneratedPlan(mockPlan);
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to generate plan", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const savePlan = async () => {
    if (!generatedPlan) return;
    const newPlan = {
      id: Date.now(),
      title: `${form.goal.replace("_", " ")} Diet Plan`,
      plan_data: generatedPlan,
      calories_target: parseInt(form.calories),
      created_at: new Date().toISOString(),
    };
    const plans = [...savedPlans, newPlan];
    localStorage.setItem("mockDietPlans", JSON.stringify(plans));
    setSavedPlans(plans);
    toast({ title: "Saved!", description: "Diet plan saved successfully." });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold flex items-center gap-3">
          <Salad className="h-8 w-8 text-primary" />
          AI DIET <span className="text-primary">PLANNER</span>
        </h1>
        <p className="text-muted-foreground mt-1">Get a personalized diet plan powered by AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">YOUR DETAILS</h2>

          <div className="space-y-2">
            <Label>Fitness Goal</Label>
            <select
              value={form.goal}
              onChange={(e) => setForm({ ...form, goal: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="weight_loss">Weight Loss</option>
              <option value="muscle_gain">Muscle Gain</option>
              <option value="maintenance">Maintenance</option>
              <option value="lean_bulk">Lean Bulk</option>
              <option value="cutting">Cutting</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Target Calories</Label>
              <Input type="number" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Meals Per Day</Label>
              <Input type="number" value={form.meals} onChange={(e) => setForm({ ...form, meals: e.target.value })} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Weight (kg)</Label>
              <Input type="number" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} placeholder="75" />
            </div>
            <div className="space-y-2">
              <Label>Activity Level</Label>
              <select
                value={form.activityLevel}
                onChange={(e) => setForm({ ...form, activityLevel: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="sedentary">Sedentary</option>
                <option value="light">Light</option>
                <option value="moderate">Moderate</option>
                <option value="active">Active</option>
                <option value="very_active">Very Active</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Dietary Restrictions</Label>
            <Input value={form.restrictions} onChange={(e) => setForm({ ...form, restrictions: e.target.value })} placeholder="e.g. vegan, gluten-free, no dairy" />
          </div>

          <Button onClick={generatePlan} disabled={loading} className="w-full font-display uppercase tracking-wider">
            {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Generating...</> : <><Sparkles className="h-4 w-4 mr-2" /> Generate AI Diet Plan</>}
          </Button>
        </motion.div>

        {/* Generated plan */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {generatedPlan ? (
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" /> AI GENERATED PLAN
                </h2>
                <Button onClick={savePlan} variant="outline" size="sm">
                  <Save className="h-4 w-4 mr-2" /> Save
                </Button>
              </div>
              <div className="prose prose-invert max-w-none text-sm">
                {typeof generatedPlan === "string" ? (
                  <div className="whitespace-pre-wrap">{generatedPlan}</div>
                ) : (
                  <pre className="bg-secondary rounded-lg p-4 text-xs overflow-auto">
                    {JSON.stringify(generatedPlan, null, 2)}
                  </pre>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-xl p-12 text-center">
              <Salad className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-30" />
              <p className="text-muted-foreground">Fill in your details and generate an AI-powered diet plan</p>
            </div>
          )}

          {/* Saved plans */}
          {savedPlans.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-sm font-bold text-muted-foreground">SAVED PLANS</h3>
              {savedPlans.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => setGeneratedPlan(plan.plan_data)}
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-left hover:border-primary transition-colors"
                >
                  <p className="font-display text-sm font-semibold">{plan.title}</p>
                  <p className="text-xs text-muted-foreground">{plan.calories_target} cal · {new Date(plan.created_at).toLocaleDateString()}</p>
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DietPlanner;

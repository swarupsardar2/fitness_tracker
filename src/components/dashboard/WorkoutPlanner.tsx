import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { Dumbbell, Sparkles, Save, Loader2, Clock, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const WorkoutPlanner = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [savedPlans, setSavedPlans] = useState<any[]>([]);
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);
  const [form, setForm] = useState({
    goal: "strength",
    duration: "60",
    difficulty: "intermediate",
    equipment: "full_gym",
    focusArea: "full_body",
  });

  useEffect(() => {
    if (!user) return;
    supabase
      .from("workout_plans")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5)
      .then(({ data }) => setSavedPlans(data || []));
  }, [user]);

  const generatePlan = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-workout-plan", {
        body: form,
      });
      if (error) throw error;
      setGeneratedPlan(data?.plan || data);
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to generate plan", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const savePlan = async () => {
    if (!user || !generatedPlan) return;
    const { error } = await supabase.from("workout_plans").insert({
      user_id: user.id,
      title: `${form.focusArea.replace("_", " ")} ${form.difficulty} workout`,
      plan_data: generatedPlan,
      difficulty: form.difficulty,
      duration_minutes: parseInt(form.duration),
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Saved!", description: "Workout plan saved." });
      const { data } = await supabase.from("workout_plans").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5);
      setSavedPlans(data || []);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold flex items-center gap-3">
          <Dumbbell className="h-8 w-8 text-primary" />
          AI WORKOUT <span className="text-primary">PLANNER</span>
        </h1>
        <p className="text-muted-foreground mt-1">AI-powered workout plans tailored to your goals</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">CUSTOMIZE YOUR WORKOUT</h2>

          <div className="space-y-2">
            <Label>Goal</Label>
            <select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              <option value="strength">Strength</option>
              <option value="hypertrophy">Hypertrophy (Muscle Growth)</option>
              <option value="endurance">Endurance</option>
              <option value="fat_loss">Fat Loss</option>
              <option value="flexibility">Flexibility</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Duration (min)</Label>
              <Input type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Difficulty</Label>
              <select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Equipment</Label>
              <select value={form.equipment} onChange={(e) => setForm({ ...form, equipment: e.target.value })} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="full_gym">Full Gym</option>
                <option value="dumbbells">Dumbbells Only</option>
                <option value="bodyweight">Bodyweight Only</option>
                <option value="resistance_bands">Resistance Bands</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Focus Area</Label>
              <select value={form.focusArea} onChange={(e) => setForm({ ...form, focusArea: e.target.value })} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="full_body">Full Body</option>
                <option value="upper_body">Upper Body</option>
                <option value="lower_body">Lower Body</option>
                <option value="core">Core</option>
                <option value="push">Push</option>
                <option value="pull">Pull</option>
                <option value="legs">Legs</option>
              </select>
            </div>
          </div>

          <Button onClick={generatePlan} disabled={loading} className="w-full font-display uppercase tracking-wider">
            {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Generating...</> : <><Sparkles className="h-4 w-4 mr-2" /> Generate AI Workout</>}
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {generatedPlan ? (
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" /> YOUR WORKOUT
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
              <Dumbbell className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-30" />
              <p className="text-muted-foreground">Customize your preferences and generate an AI workout plan</p>
            </div>
          )}

          {savedPlans.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-sm font-bold text-muted-foreground">SAVED WORKOUTS</h3>
              {savedPlans.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => setGeneratedPlan(plan.plan_data)}
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-left hover:border-primary transition-colors"
                >
                  <p className="font-display text-sm font-semibold capitalize">{plan.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" /> {plan.duration_minutes}min</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1"><Flame className="h-3 w-3" /> {plan.difficulty}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default WorkoutPlanner;

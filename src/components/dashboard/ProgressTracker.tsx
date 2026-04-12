import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { TrendingUp, Plus, Scale, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const ProgressTracker = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [logs, setLogs] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ weight: "", bodyFat: "", notes: "" });

  const fetchLogs = async () => {
    if (!user) return;
    const { data } = await supabase
      .from("progress_logs")
      .select("*")
      .eq("user_id", user.id)
      .order("logged_at", { ascending: true });
    setLogs(data || []);
  };

  useEffect(() => { fetchLogs(); }, [user]);

  const addLog = async () => {
    if (!user) return;
    const { error } = await supabase.from("progress_logs").insert({
      user_id: user.id,
      weight_kg: form.weight ? parseFloat(form.weight) : null,
      body_fat_pct: form.bodyFat ? parseFloat(form.bodyFat) : null,
      notes: form.notes || null,
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Logged!", description: "Progress saved." });
      setForm({ weight: "", bodyFat: "", notes: "" });
      setShowForm(false);
      fetchLogs();
    }
  };

  const chartData = logs.map((l) => ({
    date: new Date(l.logged_at).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    weight: l.weight_kg,
    bodyFat: l.body_fat_pct,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-primary" />
            PROGRESS <span className="text-primary">TRACKER</span>
          </h1>
          <p className="text-muted-foreground mt-1">Track your fitness journey over time</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="font-display uppercase tracking-wider">
          <Plus className="h-4 w-4 mr-2" /> Log Progress
        </Button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-xl p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-1"><Scale className="h-3 w-3" /> Weight (kg)</Label>
              <Input type="number" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} placeholder="75.5" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1"><Percent className="h-3 w-3" /> Body Fat %</Label>
              <Input type="number" value={form.bodyFat} onChange={(e) => setForm({ ...form, bodyFat: e.target.value })} placeholder="18" />
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Felt great today" />
            </div>
          </div>
          <Button onClick={addLog} className="mt-4 font-display uppercase tracking-wider">Save Entry</Button>
        </motion.div>
      )}

      {/* Charts */}
      {chartData.length > 1 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="font-display text-sm font-bold mb-4 text-muted-foreground">WEIGHT TREND</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 18%)" />
                <XAxis dataKey="date" stroke="hsl(0 0% 55%)" fontSize={12} />
                <YAxis stroke="hsl(0 0% 55%)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(0 0% 10%)", border: "1px solid hsl(0 0% 18%)", borderRadius: "8px" }} />
                <Line type="monotone" dataKey="weight" stroke="hsl(25 95% 53%)" strokeWidth={2} dot={{ fill: "hsl(25 95% 53%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="font-display text-sm font-bold mb-4 text-muted-foreground">BODY FAT TREND</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 18%)" />
                <XAxis dataKey="date" stroke="hsl(0 0% 55%)" fontSize={12} />
                <YAxis stroke="hsl(0 0% 55%)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(0 0% 10%)", border: "1px solid hsl(0 0% 18%)", borderRadius: "8px" }} />
                <Line type="monotone" dataKey="bodyFat" stroke="hsl(200 80% 55%)" strokeWidth={2} dot={{ fill: "hsl(200 80% 55%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl p-12 text-center">
          <TrendingUp className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-30" />
          <p className="text-muted-foreground">Log at least 2 entries to see your progress charts</p>
        </div>
      )}

      {/* Log history */}
      {logs.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-display text-sm font-bold text-muted-foreground">HISTORY</h3>
          <div className="space-y-2">
            {[...logs].reverse().slice(0, 10).map((log) => (
              <div key={log.id} className="bg-card border border-border rounded-lg px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{new Date(log.logged_at).toLocaleDateString()}</p>
                  {log.notes && <p className="text-xs text-muted-foreground">{log.notes}</p>}
                </div>
                <div className="flex items-center gap-4 text-sm">
                  {log.weight_kg && <span className="text-primary font-semibold">{log.weight_kg} kg</span>}
                  {log.body_fat_pct && <span className="text-muted-foreground">{log.body_fat_pct}% BF</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressTracker;

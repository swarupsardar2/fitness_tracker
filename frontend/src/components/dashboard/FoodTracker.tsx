import React, { useState, useEffect } from "react";
import { Coffee, Sun, Moon, Zap, Plus, MoreVertical, ChevronLeft, Search, Loader2, ArrowRight, Trash2, Copy, Move, Edit2 } from "lucide-react";
import { foodService, MealType, FoodLogEntry, FoodLibraryItem } from "../../services/foodService";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { ProgressBar } from "./FormComponents";

type ViewState = "DASHBOARD" | "SEARCH" | "DETAILS";

const FoodTracker: React.FC = () => {
  const [view, setView] = useState<ViewState>("DASHBOARD");
  const [logs, setLogs] = useState<FoodLogEntry[]>([]);
  const [activeMeal, setActiveMeal] = useState<MealType>("breakfast");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<FoodLibraryItem[]>([]);
  const [selectedFood, setSelectedFood] = useState<FoodLibraryItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const mealConfig = [
    { id: "breakfast", label: "Breakfast", icon: <Coffee className="h-5 w-5" />, color: "bg-orange-500", target: 562 },
    { id: "morning_snack", label: "Morning Snack", icon: <Zap className="h-5 w-5" />, color: "bg-yellow-500", target: 200 },
    { id: "lunch", label: "Lunch", icon: <Sun className="h-5 w-5" />, color: "bg-blue-500", target: 700 },
    { id: "evening_snack", label: "Evening Snack", icon: <Zap className="h-5 w-5" />, color: "bg-purple-500", target: 200 },
    { id: "dinner", label: "Dinner", icon: <Moon className="h-5 w-5" />, color: "bg-indigo-500", target: 600 },
  ];

  useEffect(() => {
    if (user) fetchLogs();
  }, [user]);

  const fetchLogs = async () => {
    const data = await foodService.getDailyLogs(user!.id);
    setLogs(data);
  };

  // Search Logic with Debounce
  useEffect(() => {
    if (searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      const results = await foodService.search(searchQuery);
      setSearchResults(results);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleLogFood = async () => {
    if (!selectedFood || !user) return;
    setLoading(true);
    const factor = selectedFood.unit === 'g' ? quantity / 100 : quantity;
    
    const logData = {
      userId: user.id,
      mealType: activeMeal,
      foodId: selectedFood._id,
      name: selectedFood.name,
      quantity,
      unit: selectedFood.unit,
      calories: Math.round(selectedFood.calories * factor),
      protein: Number((selectedFood.protein * factor).toFixed(1)),
      carbs: Number((selectedFood.carbs * factor).toFixed(1)),
      fats: Number((selectedFood.fats * factor).toFixed(1)),
      fiber: Number((selectedFood.fiber * factor).toFixed(1)),
    };

    try {
      await foodService.logFood(logData);
      toast({ title: "Added to " + activeMeal });
      fetchLogs();
      setView("DASHBOARD");
      setSearchQuery("");
      setSelectedFood(null);
    } catch (error) {
      toast({ title: "Failed to log food", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const deleteLog = async (id: string) => {
    await foodService.deleteLog(id);
    setLogs(logs.filter(l => l._id !== id));
    toast({ title: "Removed from log" });
  };

  // Calculate section totals
  const getSectionTotal = (type: string) => {
    return logs.filter(l => l.mealType === type).reduce((acc, curr) => acc + curr.calories, 0);
  };

  const totalConsumed = logs.reduce((acc, curr) => acc + curr.calories, 0);

  // Render DASHBOARD
  if (view === "DASHBOARD") {
    return (
      <div className="min-h-screen bg-background pb-20 animate-in fade-in duration-300">
        <div className="bg-card border-b border-border p-6 sticky top-0 z-20 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-foreground font-display uppercase tracking-widest">Track Food</h1>
            <div className="text-right">
              <p className="text-xs text-muted-foreground font-bold uppercase">Total Consumed</p>
              <p className="text-2xl font-black text-primary">{totalConsumed} Cal</p>
            </div>
          </div>
          <ProgressBar value={totalConsumed} maxValue={2500} />
        </div>

        <div className="p-4 space-y-6 max-w-2xl mx-auto">
          {mealConfig.map((meal) => (
            <div key={meal.id} className="bg-card border border-border rounded-2xl overflow-hidden shadow-md">
              <div className="p-5 flex justify-between items-center border-b border-border/50">
                <div className="flex items-center gap-4">
                   <div className={`${meal.color} p-2.5 rounded-xl text-white shadow-lg`}>{meal.icon}</div>
                   <div>
                     <h3 className="font-bold text-foreground">{meal.label}</h3>
                     <p className="text-xs text-muted-foreground font-bold">
                       <span className="text-primary">{getSectionTotal(meal.id)}</span> of {meal.target} Cal
                     </p>
                   </div>
                </div>
                <button 
                  onClick={() => { setActiveMeal(meal.id as MealType); setView("SEARCH"); }}
                  className="bg-primary/10 text-primary p-2 rounded-full hover:bg-primary hover:text-white transition-all shadow-sm"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>

              <div className="p-2 space-y-1">
                {logs.filter(l => l.mealType === meal.id).map((entry) => (
                  <div key={entry._id} className="flex justify-between items-center p-3 hover:bg-secondary/30 rounded-xl group transition-all">
                    <div className="flex-1">
                      <p className="font-bold text-foreground text-sm">{entry.name}</p>
                      <p className="text-xs text-muted-foreground">{entry.quantity} {entry.unit}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="font-bold text-primary text-sm">{entry.calories} Cal</p>
                      
                      {/* 3-Dot Menu */}
                      <div className="relative group/menu">
                        <button className="p-1 hover:bg-secondary rounded-lg">
                          <MoreVertical className="h-4 w-4 text-muted-foreground" />
                        </button>
                        <div className="absolute right-0 top-full mt-1 w-48 bg-card border border-border rounded-xl shadow-xl opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all z-30 p-1">
                          <button onClick={() => deleteLog(entry._id)} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-destructive hover:bg-destructive/10 rounded-lg">
                            <Trash2 className="h-3 w-3" /> Delete
                          </button>
                          <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-foreground hover:bg-secondary rounded-lg">
                            <Edit2 className="h-3 w-3" /> Edit
                          </button>
                          <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-foreground hover:bg-secondary rounded-lg">
                            <Copy className="h-3 w-3" /> Copy
                          </button>
                          <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-foreground hover:bg-secondary rounded-lg">
                            <Move className="h-3 w-3" /> Move
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {logs.filter(l => l.mealType === meal.id).length === 0 && (
                  <p className="text-[10px] text-muted-foreground text-center py-4 italic">No food added for {meal.label}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render SEARCH
  if (view === "SEARCH") {
    return (
      <div className="min-h-screen bg-background animate-in slide-in-from-right duration-300">
        <div className="bg-card border-b border-border p-4 sticky top-0 z-30 flex items-center gap-4 shadow-sm">
          <button onClick={() => setView("DASHBOARD")} className="p-2 hover:bg-secondary rounded-full">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              autoFocus
              type="text" 
              placeholder="Search food (e.g. 'Tea')" 
              className="w-full bg-secondary border border-border rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-primary transition-all text-sm font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="p-4 space-y-2">
          {searchResults.map((food) => (
            <button 
              key={food._id}
              onClick={() => { setSelectedFood(food); setQuantity(food.baseQuantity); setView("DETAILS"); }}
              className="w-full flex items-center gap-4 p-4 bg-card border border-border rounded-2xl hover:bg-secondary/50 transition-all text-left group"
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-secondary border border-border">
                <img src={food.imageUrl} alt={food.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-foreground">{food.name}</p>
                <p className="text-xs text-muted-foreground">{food.category}</p>
              </div>
              <div className="text-right">
                 <p className="text-sm font-bold text-primary">{food.calories} Cal</p>
                 <p className="text-[10px] text-muted-foreground">per {food.baseQuantity}{food.unit}</p>
              </div>
            </button>
          ))}
          {searchQuery.length >= 2 && searchResults.length === 0 && (
            <div className="py-20 text-center opacity-50">
              <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="font-bold">No food found for "{searchQuery}"</p>
            </div>
          )}
          {searchQuery.length < 2 && (
             <div className="py-10 text-center opacity-30">
               <p className="text-sm font-bold uppercase tracking-widest">Type to search the library</p>
             </div>
          )}
        </div>
      </div>
    );
  }

  // Render DETAILS
  if (view === "DETAILS" && selectedFood) {
    const factor = selectedFood.unit === 'g' ? quantity / 100 : quantity;
    const currentNutrients = {
      calories: Math.round(selectedFood.calories * factor),
      protein: (selectedFood.protein * factor).toFixed(1),
      carbs: (selectedFood.carbs * factor).toFixed(1),
      fats: (selectedFood.fats * factor).toFixed(1),
      fiber: (selectedFood.fiber * factor).toFixed(1),
    };

    return (
      <div className="min-h-screen bg-background animate-in slide-in-from-bottom duration-300 pb-32">
        <div className="relative h-64 overflow-hidden">
          <img src={selectedFood.imageUrl} alt={selectedFood.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <button 
            onClick={() => setView("SEARCH")}
            className="absolute top-6 left-6 p-2 bg-black/50 text-white rounded-full backdrop-blur-md"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="absolute bottom-6 left-6">
            <h2 className="text-3xl font-black text-white font-display uppercase tracking-widest">{selectedFood.name}</h2>
            <p className="text-primary-foreground font-bold">{selectedFood.category}</p>
          </div>
        </div>

        <div className="p-6 space-y-8 max-w-xl mx-auto">
          {/* Quantity Selector */}
          <div className="bg-card border border-border rounded-3xl p-6 shadow-xl">
             <div className="flex justify-between items-center mb-6">
               <p className="font-bold text-foreground">Select Quantity</p>
               <div className="bg-secondary rounded-lg px-3 py-1 text-xs font-bold text-primary uppercase">
                 {selectedFood.unit}
               </div>
             </div>
             <div className="flex items-center gap-4">
               <input 
                 type="number" 
                 value={quantity}
                 onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                 className="flex-1 bg-secondary border border-border rounded-xl p-4 text-center text-3xl font-black text-foreground outline-none focus:border-primary transition-all shadow-inner"
               />
               <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                 {selectedFood.unit === 'piece' ? 'Pieces' : 'Grams'}
               </div>
             </div>
          </div>

          {/* Nutrition Section */}
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 text-center shadow-sm">
                <p className="text-[10px] text-primary font-black uppercase tracking-widest mb-1">Calories</p>
                <p className="text-3xl font-black text-primary">{currentNutrients.calories}</p>
                <p className="text-[10px] text-primary/60 font-bold uppercase">Kcal</p>
             </div>
             <div className="bg-card border border-border rounded-2xl p-6 text-center shadow-sm">
                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Protein</p>
                <p className="text-3xl font-black text-foreground">{currentNutrients.protein}</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase">Grams</p>
             </div>
             <div className="bg-card border border-border rounded-2xl p-6 text-center shadow-sm">
                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Carbs</p>
                <p className="text-3xl font-black text-foreground">{currentNutrients.carbs}</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase">Grams</p>
             </div>
             <div className="bg-card border border-border rounded-2xl p-6 text-center shadow-sm">
                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Fats</p>
                <p className="text-3xl font-black text-foreground">{currentNutrients.fats}</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase">Grams</p>
             </div>
          </div>

          <div className="bg-secondary/50 rounded-2xl p-6 border border-border/50 text-center">
             <p className="text-sm text-muted-foreground font-medium">Dietary Fiber: <span className="text-foreground font-bold">{currentNutrients.fiber}g</span></p>
          </div>
        </div>

        {/* Bottom Add Button */}
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-xl border-t border-border z-40">
           <button 
             onClick={handleLogFood}
             disabled={loading}
             className="w-full bg-primary text-primary-foreground font-display font-black text-lg uppercase tracking-widest py-5 rounded-2xl shadow-[0_0_40px_rgba(255,107,0,0.4)] hover:shadow-[0_0_60px_rgba(255,107,0,0.6)] transition-all flex items-center justify-center gap-3"
           >
             {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Plus className="h-6 w-6" />}
             Add to {activeMeal.replace('_', ' ')}
             <ArrowRight className="h-6 w-6" />
           </button>
        </div>
      </div>
    );
  }

  return null;
};

export default FoodTracker;

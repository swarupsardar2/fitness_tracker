import React, { useState, useEffect } from "react";
import { X, Search, Sparkles, Loader2, Plus, ArrowRight, Utensils } from "lucide-react";
import { MealType, ParsedFood } from "../../types/food";
import { foodService } from "../../services/foodService";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  mealType: MealType | null;
  onSuccess: () => void;
}

// Mock database for suggestions
const commonFoods: ParsedFood[] = [
  { name: "Banana", quantity: "1 medium", calories: 105 },
  { name: "Apple", quantity: "1 medium", calories: 95 },
  { name: "Chicken Breast", quantity: "100g", calories: 165 },
  { name: "Brown Rice", quantity: "1 cup cooked", calories: 216 },
  { name: "Egg (Boiled)", quantity: "1 large", calories: 78 },
  { name: "Greek Yogurt", quantity: "200g", calories: 120 },
  { name: "Almonds", quantity: "28g", calories: 164 },
  { name: "Oatmeal", quantity: "1 cup cooked", calories: 158 },
  { name: "Peanut Butter", quantity: "1 tbsp", calories: 94 },
  { name: "Protein Shake", quantity: "1 scoop", calories: 120 },
  { name: "Avocado", quantity: "1/2 medium", calories: 160 },
  { name: "Salmon Fillet", quantity: "150g", calories: 312 },
  { name: "Sweet Potato", quantity: "100g", calories: 86 },
  { name: "Spinach", quantity: "2 cups raw", calories: 14 },
  { name: "Milk (Whole)", quantity: "1 cup", calories: 149 },
];

const AddFoodModal: React.FC<Props> = ({ isOpen, onClose, mealType, onSuccess }) => {
  const [activeTab, setActiveTab] = useState<"search" | "ai">("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<ParsedFood[]>([]);
  const [aiText, setAiText] = useState("");
  const [loading, setLoading] = useState(false);
  const [parsedItems, setParsedItems] = useState<ParsedFood[]>([]);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const filtered = commonFoods.filter(food => 
        food.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  if (!isOpen) return null;

  const handleAiParse = async () => {
    if (!aiText.trim()) return;
    setLoading(true);
    try {
      const result = await foodService.aiParse(aiText);
      setParsedItems(result.items);
      toast({ title: "AI Parsed Successfully!", description: `Found ${result.items.length} items.` });
    } catch (error) {
      toast({ title: "Error", description: "AI could not parse that.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleAddItems = async (items: ParsedFood[]) => {
    if (!user || !mealType) return;
    setLoading(true);
    try {
      for (const item of items) {
        await foodService.addEntry({
          userId: user.id,
          mealType,
          foodName: item.name,
          quantity: item.quantity,
          calories: item.calories
        });
      }
      toast({ title: "Success!", description: "Food added to your log." });
      setSearchQuery("");
      setSuggestions([]);
      setAiText("");
      setParsedItems([]);
      onSuccess();
      onClose();
    } catch (error) {
      toast({ title: "Error", description: "Failed to add food.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const selectSuggestion = (food: ParsedFood) => {
    setParsedItems([food]);
    setSearchQuery(food.name);
    setSuggestions([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-card w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-border animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-border flex justify-between items-center bg-secondary/30">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Add Food</h2>
            <p className="text-sm text-muted-foreground capitalize">Log your {mealType?.replace("_", " ")}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-secondary rounded-full transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex border-b border-border">
          <button 
            onClick={() => setActiveTab("search")}
            className={`flex-1 py-4 font-bold text-sm flex items-center justify-center gap-2 transition-all ${activeTab === "search" ? "bg-primary text-primary-foreground" : "hover:bg-secondary text-muted-foreground"}`}
          >
            <Search className="h-4 w-4" /> Smart Search
          </button>
          <button 
            onClick={() => setActiveTab("ai")}
            className={`flex-1 py-4 font-bold text-sm flex items-center justify-center gap-2 transition-all ${activeTab === "ai" ? "bg-primary text-primary-foreground" : "hover:bg-secondary text-muted-foreground"}`}
          >
            <Sparkles className="h-4 w-4" /> AI Voice/Text
          </button>
        </div>

        <div className="p-6 min-h-[450px]">
          {activeTab === "search" ? (
            <div className="space-y-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Type to search (e.g. 'Egg')..." 
                  className="w-full bg-secondary/50 border border-border rounded-xl pl-12 pr-4 py-4 outline-none focus:border-primary transition-all text-lg font-medium shadow-inner"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Suggestions Dropdown */}
              {suggestions.length > 0 && (
                <div className="bg-card border border-border rounded-xl shadow-xl overflow-hidden animate-in slide-in-from-top-2 duration-200">
                  {suggestions.slice(0, 5).map((food, i) => (
                    <button 
                      key={i} 
                      onClick={() => selectSuggestion(food)}
                      className="w-full flex items-center gap-3 p-4 hover:bg-primary/10 transition-colors border-b border-border/50 last:border-0"
                    >
                      <Utensils className="h-4 w-4 text-primary" />
                      <div className="text-left flex-1">
                        <p className="font-bold text-foreground">{food.name}</p>
                        <p className="text-xs text-muted-foreground">{food.quantity}</p>
                      </div>
                      <p className="font-bold text-primary">{food.calories} kcal</p>
                      <Plus className="h-4 w-4 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              )}

              {parsedItems.length > 0 && searchQuery.length > 0 && (
                <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mt-6 animate-in zoom-in-95">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-xs font-bold text-primary uppercase tracking-widest">Selected Item</p>
                    <button onClick={() => setParsedItems([])} className="text-xs text-muted-foreground hover:text-foreground">Clear</button>
                  </div>
                  {parsedItems.map((item, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <div>
                        <p className="text-xl font-bold text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.quantity}</p>
                      </div>
                      <p className="text-2xl font-black text-primary">{item.calories} <span className="text-xs font-bold">kcal</span></p>
                    </div>
                  ))}
                  <button 
                    onClick={() => handleAddItems(parsedItems)}
                    disabled={loading}
                    className="mt-6 w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 shadow-lg"
                  >
                    {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
                    Add to {mealType?.replace("_", " ")}
                  </button>
                </div>
              )}

              {suggestions.length === 0 && searchQuery.length > 2 && parsedItems.length === 0 && (
                <div className="text-center py-10 opacity-50">
                  <Search className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                  <p className="font-medium text-muted-foreground">No matches found.</p>
                  <p className="text-xs">Try using the AI tab for custom descriptions!</p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 shadow-inner">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <p className="text-sm text-primary font-bold uppercase tracking-widest">AI Natural Language Logger</p>
                </div>
                <textarea 
                  placeholder="e.g. 'I had 2 fried eggs with 2 slices of whole wheat bread and an avocado'"
                  className="w-full bg-background border border-border rounded-xl p-5 min-h-[140px] outline-none focus:border-primary transition-all text-foreground text-lg shadow-sm"
                  value={aiText}
                  onChange={(e) => setAiText(e.target.value)}
                />
                <button 
                  onClick={handleAiParse}
                  disabled={loading || !aiText.trim()}
                  className="mt-4 w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all shadow-lg"
                >
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                  Identify Multiple Items with AI
                </button>
              </div>

              {parsedItems.length > 0 && (
                <div className="animate-in slide-in-from-bottom-4 duration-500">
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">AI Result Summary</p>
                    <span className="text-sm font-black text-primary">{parsedItems.reduce((acc, curr) => acc + curr.calories, 0)} Total kcal</span>
                  </div>
                  <div className="space-y-2 max-h-[180px] overflow-auto pr-2 custom-scrollbar">
                    {parsedItems.map((item, i) => (
                      <div key={i} className="flex justify-between items-center p-4 bg-secondary/30 rounded-xl border border-border/50">
                        <div>
                          <p className="font-bold text-foreground">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{item.quantity}</p>
                        </div>
                        <p className="font-bold text-primary">{item.calories} kcal</p>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => handleAddItems(parsedItems)}
                    disabled={loading}
                    className="mt-6 w-full bg-foreground text-background py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-xl"
                  >
                    Confirm & Add All to {mealType?.replace("_", " ")}
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddFoodModal;

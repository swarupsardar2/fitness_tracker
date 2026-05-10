import React, { useState, useRef } from "react";
import { ProgressBar } from "@/components/dashboard/FormComponents";
import { UtensilsCrossed, Camera, Lightbulb, ClipboardList, Upload, TrendingUp, Search, Loader2, Sparkles, X } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface FoodResult {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  healthTip: string;
  imageUrl?: string;
}

interface ProgressAnalysis {
  estimatedBodyFat: number;
  observations: string[];
  motivationalTip: string;
}

interface ProgressImage {
  id: string;
  week: number;
  date: string;
  image: string;
  notes: string;
  analysis?: ProgressAnalysis;
}

const CameraAI: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"food" | "progress">("food");
  const [foodResult, setFoodResult] = useState<FoodResult | null>(null);
  const [showFoodResult, setShowFoodResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadedFoodImage, setUploadedFoodImage] = useState<string | null>(null);
  const [progressImages, setProgressImages] = useState<ProgressImage[]>([]);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const progressFileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, mode: "food" | "progress") => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      if (mode === "food") {
        setUploadedFoodImage(base64String); // Store the actual uploaded image
        await analyzeFood(base64String);
      } else {
        await analyzeProgress(base64String);
      }
    };
    reader.readAsDataURL(file);
  };

  const analyzeFood = async (image: string) => {
    setLoading(true);
    try {
      const data = await apiRequest('/camera/analyze-food', 'POST', { image });
      setFoodResult({ ...data, imageUrl: image }); // Use uploaded image
      setShowFoodResult(true);
      toast({ title: "Analysis Complete", description: `Identified: ${data.name}` });
    } catch (error) {
      toast({ title: "AI Error", description: "Failed to analyze food image.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSearchFood = async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    try {
      const data = await apiRequest('/camera/search-food', 'POST', { query: searchQuery });
      // Clear previous uploads since we are searching
      setUploadedFoodImage(null);
      
      // Use a highly relevant image service (LoremFlickr is great for food keywords)
      const keyword = data.name.split(' ').join(',');
      const searchedImageUrl = `https://loremflickr.com/800/600/food,${keyword}`;
      
      setFoodResult({ ...data, imageUrl: searchedImageUrl });
      setShowFoodResult(true);
      setSearchQuery("");
      toast({ title: "Search Complete", description: `Found info for: ${data.name}` });
    } catch (error) {
      toast({ title: "AI Error", description: "Failed to find food info.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const analyzeProgress = async (image: string) => {
    setLoading(true);
    try {
      const data = await apiRequest('/camera/analyze-progress', 'POST', { image });
      const newEntry: ProgressImage = {
        id: Date.now().toString(),
        week: progressImages.length + 1,
        date: new Date().toISOString().split("T")[0],
        image: image,
        notes: `AI Analysis: ${data.observations[0]}`,
        analysis: data
      };
      setProgressImages(prev => [...prev, newEntry]);
      toast({ title: "Progress Analyzed!", description: "AI has updated your stats based on your photo." });
    } catch (error) {
      toast({ title: "AI Error", description: "Failed to analyze progress photo.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border py-8 shadow-sm">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl font-bold text-foreground mb-2 flex justify-center items-center gap-3">
            <Camera className="h-10 w-10 text-primary" />
            IronForge Vision AI
          </h1>
          <p className="text-muted-foreground text-lg">
            Smart nutrition estimation and physical transformation analysis
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-12 justify-center">
            <button
              onClick={() => setActiveTab("food")}
              className={`py-5 font-display font-bold border-b-4 transition-all flex items-center gap-3 ${
                activeTab === "food"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <UtensilsCrossed className="h-6 w-6" />
              Nutrient Scanner
            </button>
            <button
              onClick={() => setActiveTab("progress")}
              className={`py-5 font-display font-bold border-b-4 transition-all flex items-center gap-3 ${
                activeTab === "progress"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <TrendingUp className="h-6 w-6" />
              Transformation Tracker
            </button>
          </div>
        </div>
      </div>

      {/* Food Calorie Estimator */}
      {activeTab === "food" && (
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl relative overflow-hidden">
              <h2 className="font-display text-2xl font-bold text-foreground mb-8">Nutrition Analysis</h2>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-24 animate-in fade-in duration-500">
                  <Loader2 className="h-16 w-16 text-primary animate-spin mb-6" />
                  <p className="text-xl font-bold text-foreground animate-pulse tracking-wide">AI is Processing Nutrition Data...</p>
                  <p className="text-muted-foreground mt-2 italic text-sm text-center">Consulting expert databases for accurate macros</p>
                </div>
              ) : !showFoodResult ? (
                <div className="space-y-10">
                  {/* Search Bar */}
                  <div className="relative group">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSearchFood()}
                      placeholder="Search any food (e.g., 'Salmon with asparagus')..."
                      className="w-full bg-secondary/50 border-2 border-border rounded-xl pl-12 pr-4 py-4 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all text-lg font-medium outline-none shadow-inner"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <button
                      onClick={handleSearchFood}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-all shadow-md"
                    >
                      Search
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                     <div className="h-px bg-border flex-1"></div>
                     <span className="text-muted-foreground font-bold text-xs uppercase tracking-widest">OR</span>
                     <div className="h-px bg-border flex-1"></div>
                  </div>

                  {/* Camera Upload */}
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-4 border-dashed border-border rounded-2xl p-16 text-center bg-secondary/30 hover:bg-secondary/50 hover:border-primary/50 transition-all cursor-pointer group shadow-inner"
                  >
                    <div className="bg-primary/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <Camera className="h-10 w-10 text-primary" />
                    </div>
                    <p className="text-xl font-bold text-foreground mb-2">Snap or Upload Food Photo</p>
                    <p className="text-muted-foreground">AI will analyze the portion and estimate macros instantly</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileChange(e, "food")}
                    />
                  </div>
                </div>
              ) : (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                  {/* Result Display with Image */}
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    {/* Food Image */}
                    <div className="relative h-64 md:h-[400px] rounded-2xl overflow-hidden shadow-lg border border-border bg-secondary">
                      <img 
                        src={foodResult?.imageUrl || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"} 
                        alt={foodResult?.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to a nice generic food image if search fails
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800";
                        }}
                      />
                      <div className="absolute top-0 right-0 p-3">
                         <div className="bg-primary/90 text-primary-foreground text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                           <Sparkles className="h-3 w-3" /> 
                           {uploadedFoodImage ? "Your Photo Analyzed" : "AI Identified Visual"}
                         </div>
                      </div>
                    </div>

                    {/* Macro Details */}
                    <div className="bg-secondary/50 rounded-2xl p-8 border border-border shadow-inner flex flex-col justify-center">
                      <h3 className="font-display text-3xl font-bold text-foreground mb-8 border-b border-border pb-4">
                        {foodResult?.name}
                      </h3>
                      
                      <div className="grid grid-cols-2 gap-4 mb-10">
                        <div className="bg-card border border-border rounded-xl p-6 text-center shadow-sm">
                          <p className="text-muted-foreground text-[10px] uppercase font-bold mb-1 tracking-widest">Calories</p>
                          <p className="text-primary font-bold text-3xl">{foodResult?.calories}</p>
                        </div>
                        <div className="bg-card border border-border rounded-xl p-6 text-center shadow-sm">
                          <p className="text-muted-foreground text-[10px] uppercase font-bold mb-1 tracking-widest">Protein</p>
                          <p className="text-primary font-bold text-3xl">{foodResult?.protein}g</p>
                        </div>
                        <div className="bg-card border border-border rounded-xl p-6 text-center shadow-sm">
                          <p className="text-muted-foreground text-[10px] uppercase font-bold mb-1 tracking-widest">Carbs</p>
                          <p className="text-primary font-bold text-3xl">{foodResult?.carbs}g</p>
                        </div>
                        <div className="bg-card border border-border rounded-xl p-6 text-center shadow-sm">
                          <p className="text-muted-foreground text-[10px] uppercase font-bold mb-1 tracking-widest">Fat</p>
                          <p className="text-primary font-bold text-3xl">{foodResult?.fat}g</p>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <ProgressBar label="Protein" value={foodResult?.protein || 0} maxValue={40} showPercentage={false} />
                        <ProgressBar label="Carbs" value={foodResult?.carbs || 0} maxValue={60} showPercentage={false} />
                        <ProgressBar label="Fat" value={foodResult?.fat || 0} maxValue={20} showPercentage={false} />
                      </div>
                    </div>
                  </div>

                  {/* Health Tip */}
                  <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 mb-8 flex items-start gap-4 shadow-sm">
                    <Lightbulb className="h-6 w-6 text-primary shrink-0" />
                    <div>
                      <p className="text-primary font-bold mb-1 font-display uppercase tracking-widest text-xs">Nutritionist Insight</p>
                      <p className="text-muted-foreground leading-relaxed italic text-lg">" {foodResult?.healthTip} "</p>
                    </div>
                  </div>

                  {/* Buttons */}
                  <button
                    onClick={() => {
                      setShowFoodResult(false);
                      setUploadedFoodImage(null);
                    }}
                    className="w-full bg-secondary text-foreground font-display font-bold py-5 rounded-xl hover:bg-secondary/80 transition-all border-2 border-border shadow-lg"
                  >
                    Analyze Another Item
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Progress Tracker */}
      {activeTab === "progress" && (
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-10">
              <h2 className="font-display text-3xl font-bold text-foreground">Transformation Timeline</h2>
              <button
                onClick={() => progressFileInputRef.current?.click()}
                disabled={loading}
                className="bg-primary text-primary-foreground font-display font-bold px-8 py-3 rounded-xl hover:bg-primary/90 transition-all flex items-center gap-2 shadow-xl disabled:opacity-50"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}
                {loading ? "AI Analysis..." : `Upload Week ${progressImages.length + 1} Photo`}
              </button>
              <input
                ref={progressFileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileChange(e, "progress")}
              />
            </div>

            <div className="space-y-8">
              {progressImages.length === 0 && !loading && (
                <div className="p-20 border-4 border-dashed border-border rounded-3xl text-center bg-secondary/20 shadow-inner">
                  <TrendingUp className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-20" />
                  <p className="text-muted-foreground text-xl font-medium">No progress photos yet. Start your journey today!</p>
                </div>
              )}

              {progressImages.map((img, idx) => (
                <div key={img.id} className="bg-card border border-border rounded-3xl overflow-hidden shadow-2xl group hover:border-primary/30 transition-all duration-300">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="relative h-[450px] overflow-hidden">
                      <img src={img.image} alt={`Week ${img.week}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                        <div>
                          <span className="bg-primary text-primary-foreground font-bold px-4 py-1 rounded-full text-sm uppercase tracking-widest mb-2 inline-block shadow-lg">
                            Week {img.week}
                          </span>
                          <p className="text-white/80 font-medium">{new Date(img.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-10 flex flex-col justify-center">
                      <h3 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                        <Sparkles className="h-7 w-7 text-primary" />
                        AI Transformation Report
                      </h3>
                      
                      {img.analysis && (
                        <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
                          <div className="flex items-center gap-6">
                            <div className="bg-secondary/50 p-6 rounded-2xl border border-border flex-1 text-center shadow-inner">
                              <p className="text-muted-foreground text-xs uppercase font-bold mb-1 tracking-widest">Est. Body Fat</p>
                              <p className="text-primary font-bold text-4xl">{img.analysis.estimatedBodyFat}%</p>
                            </div>
                            <div className="bg-primary/10 p-6 rounded-2xl border border-primary/20 flex-1 text-center shadow-sm">
                               <TrendingUp className="h-6 w-6 text-primary mx-auto mb-1" />
                               <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Transforming</p>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <p className="font-bold text-foreground text-sm uppercase tracking-widest flex items-center gap-2">
                              <ClipboardList className="h-4 w-4 text-primary" /> AI Insights:
                            </p>
                            <ul className="space-y-3">
                              {img.analysis.observations.map((obs, i) => (
                                <li key={i} className="flex items-start gap-3 text-muted-foreground text-sm leading-relaxed">
                                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0 shadow-[0_0_8px_rgba(255,107,0,0.6)]" />
                                  {obs}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="p-6 bg-primary/5 rounded-2xl border-l-4 border-primary italic text-foreground text-sm leading-relaxed shadow-sm">
                            "{img.analysis.motivationalTip}"
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraAI;

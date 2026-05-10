import React, { useState } from "react";
import { Heart, Footprints, Flame, Weight, Activity, TrendingUp, TrendingDown, Edit2, Check } from "lucide-react";

interface MetricCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, icon, children }) => (
  <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all" style={{ boxShadow: "var(--shadow-card)" }}>
    <div className="flex items-center gap-2 mb-4">
      <div className="bg-primary/10 p-2 rounded-lg">
        {icon}
      </div>
      <h3 className="font-semibold text-foreground">{title}</h3>
    </div>
    {children}
  </div>
);

const HealthMetrics: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [healthData, setHealthData] = useState({
    steps: 7540,
    stepGoal: 10000,
    caloriesBurned: 2150,
    caloriesIntake: 1800,
    weight: 72,
    height: 1.75,
    heartRate: 72,
    restingHeartRate: 65,
    weightTrend: [69.2, 69.5, 69.8, 70.1, 70.5, 71.2, 72],
  });

  const handleInputChange = (field: keyof typeof healthData, value: string) => {
    setHealthData(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0
    }));
  };

  // Calculations
  const stepProgress = (healthData.steps / healthData.stepGoal) * 100;
  const distance = (healthData.steps * 0.0008).toFixed(2);
  const caloriesRemaining = healthData.caloriesBurned - healthData.caloriesIntake;
  const bmi = (healthData.weight / (healthData.height * healthData.height)).toFixed(1);
  
  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: "Underweight", color: "text-blue-500" };
    if (bmi < 25) return { label: "Normal", color: "text-green-500" };
    if (bmi < 30) return { label: "Overweight", color: "text-orange-500" };
    return { label: "Obese", color: "text-red-500" };
  };

  const bmiCategory = getBMICategory(parseFloat(bmi));
  const weightTrend = healthData.weightTrend[healthData.weightTrend.length - 1] < healthData.weightTrend[0];
  const maxWeight = Math.max(...healthData.weightTrend);
  const minWeight = Math.min(...healthData.weightTrend);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="h-6 w-6 text-primary" />
              <h1 className="font-display text-3xl font-bold text-foreground tracking-wide">
                HEALTH METRICS
              </h1>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              {isEditing ? <><Check className="h-4 w-4" /> Save</> : <><Edit2 className="h-4 w-4" /> Edit</>}
            </button>
          </div>
          <p className="text-muted-foreground ml-9">
            Daily health statistics and progress tracking
          </p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Step Tracker Card */}
          <MetricCard
            title="Step Tracker"
            icon={<Footprints className="h-5 w-5 text-primary" />}
          >
            <div className="space-y-4">
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={healthData.steps} 
                      onChange={(e) => handleInputChange("steps", e.target.value)}
                      className="text-4xl font-bold bg-background border border-border rounded px-2 w-full max-w-[150px] text-foreground"
                    />
                  ) : (
                    <span className="text-4xl font-bold text-foreground">{healthData.steps.toLocaleString()}</span>
                  )}
                  <span className="text-sm text-muted-foreground">steps</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">Goal: {healthData.stepGoal.toLocaleString()} steps</p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all"
                  style={{ width: `${Math.min(stepProgress, 100)}%` }}
                />
              </div>

              {/* Distance */}
              <div className="bg-secondary rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Distance</p>
                <p className="font-bold text-foreground">{distance} km</p>
              </div>

              {/* AI Insight */}
              <p className="text-xs text-primary bg-primary/5 border border-primary/20 rounded px-2 py-1">
                ✓ You reached {Math.round(stepProgress)}% of your step goal
              </p>
            </div>
          </MetricCard>

          {/* Calories Card */}
          <MetricCard
            title="Calorie Balance"
            icon={<Flame className="h-5 w-5 text-primary" />}
          >
            <div className="space-y-4">
              {/* Burned */}
              <div>
                <p className="text-xs text-muted-foreground mb-1">Burned</p>
                <div className="flex items-baseline gap-2">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={healthData.caloriesBurned} 
                      onChange={(e) => handleInputChange("caloriesBurned", e.target.value)}
                      className="text-3xl font-bold bg-background border border-border rounded px-2 w-full max-w-[120px] text-primary"
                    />
                  ) : (
                    <span className="text-3xl font-bold text-primary">{healthData.caloriesBurned}</span>
                  )}
                  <span className="text-sm text-muted-foreground">kcal</span>
                </div>
              </div>

              {/* Intake */}
              <div>
                <p className="text-xs text-muted-foreground mb-1">Intake</p>
                <div className="flex items-baseline gap-2">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={healthData.caloriesIntake} 
                      onChange={(e) => handleInputChange("caloriesIntake", e.target.value)}
                      className="text-3xl font-bold bg-background border border-border rounded px-2 w-full max-w-[120px] text-orange-500"
                    />
                  ) : (
                    <span className="text-3xl font-bold text-orange-500">{healthData.caloriesIntake}</span>
                  )}
                  <span className="text-sm text-muted-foreground">kcal</span>
                </div>
              </div>

              {/* Remaining */}
              <div className="bg-secondary rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Remaining</p>
                <p className="font-bold text-foreground text-xl">{caloriesRemaining} kcal</p>
              </div>

              {/* AI Insight */}
              <p className="text-xs text-primary bg-primary/5 border border-primary/20 rounded px-2 py-1">
                ✓ Calorie balance is healthy today
              </p>
            </div>
          </MetricCard>

          {/* BMI Card */}
          <MetricCard
            title="BMI Indicator"
            icon={<Activity className="h-5 w-5 text-primary" />}
          >
            <div className="space-y-4">
              {/* Height & Weight */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-secondary rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Height (m)</p>
                  {isEditing ? (
                    <input 
                      type="number" 
                      step="0.01"
                      value={healthData.height} 
                      onChange={(e) => handleInputChange("height", e.target.value)}
                      className="font-bold bg-background border border-border rounded px-2 w-full text-foreground"
                    />
                  ) : (
                    <p className="font-bold text-foreground">{healthData.height}m</p>
                  )}
                </div>
                <div className="bg-secondary rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Weight (kg)</p>
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={healthData.weight} 
                      onChange={(e) => handleInputChange("weight", e.target.value)}
                      className="font-bold bg-background border border-border rounded px-2 w-full text-foreground"
                    />
                  ) : (
                    <p className="font-bold text-foreground">{healthData.weight} kg</p>
                  )}
                </div>
              </div>

              {/* BMI Value */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">BMI Score</p>
                <div className="text-4xl font-bold text-foreground mb-2">{bmi}</div>
              </div>

              {/* Category Badge */}
              <div className={`bg-secondary rounded-lg p-3 text-center`}>
                <p className={`font-bold text-sm ${bmiCategory.color}`}>
                  {bmiCategory.label}
                </p>
              </div>

              {/* AI Insight */}
              <p className="text-xs text-primary bg-primary/5 border border-primary/20 rounded px-2 py-1">
                ✓ BMI is in {bmiCategory.label.toLowerCase()} range
              </p>
            </div>
          </MetricCard>

          {/* Weight Tracker Card */}
          <MetricCard
            title="Weight Tracker"
            icon={<Weight className="h-5 w-5 text-primary" />}
          >
            <div className="space-y-4">
              {/* Current Weight */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">Current Weight</p>
                <div className="flex items-center gap-3">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={healthData.weight} 
                      onChange={(e) => {
                        handleInputChange("weight", e.target.value);
                        // Also update the latest weight in the trend so chart updates
                        const val = parseFloat(e.target.value) || 0;
                        setHealthData(prev => ({
                          ...prev,
                          weightTrend: [...prev.weightTrend.slice(0, -1), val]
                        }));
                      }}
                      className="text-4xl font-bold bg-background border border-border rounded px-2 w-full max-w-[120px] text-foreground"
                    />
                  ) : (
                    <span className="text-4xl font-bold text-foreground">{healthData.weight}</span>
                  )}
                  <span className="text-sm text-muted-foreground">kg</span>
                  {weightTrend ? (
                    <TrendingDown className="h-5 w-5 text-green-500" />
                  ) : (
                    <TrendingUp className="h-5 w-5 text-orange-500" />
                  )}
                </div>
              </div>

              {/* 7-Day Range */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-secondary rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Min (7d)</p>
                  <p className="font-bold text-foreground">{minWeight.toFixed(1)} kg</p>
                </div>
                <div className="bg-secondary rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Max (7d)</p>
                  <p className="font-bold text-foreground">{maxWeight.toFixed(1)} kg</p>
                </div>
              </div>

              {/* Mini Chart */}
              <div className="bg-secondary rounded-lg p-3 h-16 flex items-end gap-1">
                {healthData.weightTrend.map((weight, idx) => (
                  <div
                    key={idx}
                    className="flex-1 bg-primary/20 rounded-t hover:bg-primary/40 transition-colors"
                    style={{
                      height: `${((weight - minWeight) / (maxWeight - minWeight)) * 100}%`,
                      minHeight: "4px",
                    }}
                    title={`Day ${idx + 1}: ${weight}kg`}
                  />
                ))}
              </div>

              {/* AI Insight */}
              <p className="text-xs text-primary bg-primary/5 border border-primary/20 rounded px-2 py-1">
                ✓ Weight {weightTrend ? "decreasing" : "increasing"} this week
              </p>
            </div>
          </MetricCard>

          {/* Heart Rate Card */}
          <MetricCard
            title="Heart Rate"
            icon={<Heart className="h-5 w-5 text-primary" />}
          >
            <div className="space-y-4">
              {/* Current BPM */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">Current BPM</p>
                <div className="flex items-center gap-3">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={healthData.heartRate} 
                      onChange={(e) => handleInputChange("heartRate", e.target.value)}
                      className="text-4xl font-bold bg-background border border-border rounded px-2 w-full max-w-[120px] text-red-500"
                    />
                  ) : (
                    <span className="text-4xl font-bold text-red-500">{healthData.heartRate}</span>
                  )}
                  <span className="text-sm text-muted-foreground">bpm</span>
                </div>
              </div>

              {/* Resting BPM */}
              <div className="bg-secondary rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Resting BPM</p>
                {isEditing ? (
                  <input 
                    type="number" 
                    value={healthData.restingHeartRate} 
                    onChange={(e) => handleInputChange("restingHeartRate", e.target.value)}
                    className="font-bold text-xl bg-background border border-border rounded px-2 w-full max-w-[100px] text-foreground"
                  />
                ) : (
                  <p className="font-bold text-foreground text-xl">{healthData.restingHeartRate} bpm</p>
                )}
              </div>

              {/* Heart Rate Zone Indicator */}
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">Zone</p>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Rest</span>
                    <span className="text-muted-foreground">{healthData.restingHeartRate} bpm</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="bg-green-500 h-full"
                      style={{ width: `${(healthData.heartRate / 200) * 100}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Max</span>
                    <span className="text-muted-foreground">200 bpm</span>
                  </div>
                </div>
              </div>

              {/* AI Insight */}
              <p className="text-xs text-primary bg-primary/5 border border-primary/20 rounded px-2 py-1">
                ✓ Heart rate in optimal zone
              </p>
            </div>
          </MetricCard>

        </div>

        {/* Summary Stats */}
        <div className="mt-8 bg-primary/5 border border-primary/20 rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            Daily Summary
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Activity</p>
              <p className="text-lg font-bold text-foreground">{Math.round(stepProgress)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Calorie Balance</p>
              <p className="text-lg font-bold text-primary">+{caloriesRemaining}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">BMI Status</p>
              <p className={`text-lg font-bold ${bmiCategory.color}`}>{bmiCategory.label}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Heart Status</p>
              <p className="text-lg font-bold text-green-500">Healthy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthMetrics;

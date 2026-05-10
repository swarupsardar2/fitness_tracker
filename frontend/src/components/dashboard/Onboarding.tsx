import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FormInput, FormSelect } from "@/components/dashboard/FormComponents";

interface OnboardingProps {
  onComplete?: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    location: "",
    email: "",
    password: "",
    fitnessLevel: "Beginner",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (currentStep === 1) {
      if (!formData.fullName.trim())
        newErrors.fullName = "Full name is required";
      if (!formData.age) newErrors.age = "Age is required";
      else if (parseInt(formData.age) < 10 || parseInt(formData.age) > 80)
        newErrors.age = "Age must be between 10 and 80";
      if (!formData.location.trim()) newErrors.location = "Location is required";
    } else if (currentStep === 2) {
      if (!formData.email.trim()) newErrors.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        newErrors.email = "Invalid email format";
      if (!formData.password) newErrors.password = "Password is required";
      else if (formData.password.length < 6)
        newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(2)) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        localStorage.setItem("user", JSON.stringify(formData));
        setIsLoading(false);
        
        // If onComplete callback is provided (from Auth flow), call it
        if (onComplete) {
          onComplete();
        } else {
          // Otherwise navigate to dashboard (standalone usage)
          navigate("/dashboard");
        }
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            FitAI Pro
          </h1>
          <p className="text-muted-foreground">
            Get started on your fitness journey
          </p>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-lg p-8">
          {/* Progress Indicator */}
          <div className="flex gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full transition-all ${
                  s <= step
                    ? "bg-primary"
                    : "bg-secondary"
                }`}
              />
            ))}
          </div>

          <form onSubmit={step === 3 ? handleSubmit : (e) => e.preventDefault()}>
            {/* Step 1: Basic Info */}
            {step === 1 && (
              <div>
                <h2 className="font-display text-xl font-bold text-foreground mb-6">
                  Basic Information
                </h2>
                <FormInput
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  error={errors.fullName}
                />
                <FormInput
                  label="Age"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Age (10-80)"
                  min="10"
                  max="80"
                  error={errors.age}
                />
                <FormInput
                  label="Location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City/Area"
                  error={errors.location}
                />
              </div>
            )}

            {/* Step 2: Account */}
            {step === 2 && (
              <div>
                <h2 className="font-display text-xl font-bold text-foreground mb-6">
                  Create Account
                </h2>
                <FormInput
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  error={errors.email}
                />
                <FormInput
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
                  error={errors.password}
                />
              </div>
            )}

            {/* Step 3: Fitness Level */}
            {step === 3 && (
              <div>
                <h2 className="font-display text-xl font-bold text-foreground mb-6">
                  Fitness Level
                </h2>
                <p className="text-muted-foreground mb-4">
                  This helps us customize your programs
                </p>
                <div className="space-y-3">
                  {["Beginner", "Moderate", "Experienced"].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          fitnessLevel: level,
                        }))
                      }
                      className={`w-full p-4 rounded-lg border-2 transition-all ${
                        formData.fitnessLevel === level
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-foreground hover:border-primary/50"
                      }`}
                    >
                      <p className="font-semibold">{level}</p>
                      <p className="text-sm opacity-70">
                        {level === "Beginner" &&
                          "Just starting your fitness journey"}
                        {level === "Moderate" &&
                          "Training regularly for 1-2 years"}
                        {level === "Experienced" &&
                          "Training for 2+ years consistently"}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex-1 border-2 border-border text-foreground font-semibold py-3 rounded-lg hover:border-primary/50 transition-all"
                >
                  Back
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary/90 transition-all"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50"
                >
                  {isLoading ? "Setting up..." : "Get Started"}
                </button>
              )}
            </div>
          </form>

          {/* Login Link */}
          <p className="text-center text-muted-foreground mt-6 text-sm">
            Already have an account?{" "}
            <a href="/auth" className="text-primary hover:underline">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;

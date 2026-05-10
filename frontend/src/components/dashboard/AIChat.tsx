import React, { useState } from "react";
import { MessageCircle, Send, Zap, Lock, AlertCircle, Sparkles, BarChart3, Settings } from "lucide-react";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
  creditsUsed?: number;
}

interface UserPlan {
  name: "Starter" | "Pro" | "Elite";
  credits: number;
  maxCredits: number;
  messagesPerDay: number;
  features: string[];
}

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content: "Hello! I'm your AI Fitness Coach. I can help you with personalized advice based on your workout progress, diet plans, gym selection, and fitness goals. How can I assist you today?",
      timestamp: new Date(Date.now() - 60000),
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const [userPlan, setUserPlan] = useState<UserPlan>({
    name: "Starter",
    credits: 45,
    maxCredits: 50,
    messagesPerDay: 10,
    features: ["Basic Analysis", "Workout Tips", "Diet Suggestions"],
  });

  const [isTyping, setIsTyping] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);

  const mockAIResponses: { [key: string]: string } = {
    progress:
      "Based on your progress data, I can see you've been making consistent gains! Your recent workouts show improved strength metrics. I recommend focusing on recovery and maintaining your current training split. Keep up the great work! 💪",
    diet: "Your diet plan looks well-balanced with good macro distribution. I suggest incorporating more variety in your carb sources and ensuring you're hitting your protein targets consistently. Consider adding more vegetables to each meal for micronutrient density.",
    gym: "The gym selection looks great! The nearest gyms have excellent trainer recommendations for your fitness goals. I'd suggest starting with a gym that has your preferred equipment and experienced trainers in strength training.",
    workout:
      "Your workout routine is solid! I recommend progressive overload by increasing weight 2-5% weekly. Ensure proper form before adding weight. Also, consider deload weeks every 4-6 weeks to prevent burnout and injury.",
    goal: "Based on your fitness goal of muscle gain, you're on the right track! I suggest: 1) Maintain 0.8-1g protein per lb, 2) Eat in a 300-500 cal surplus, 3) Focus on compound exercises, 4) Get 7-9 hours of sleep daily.",
    trainer:
      "The trainers in your selected gyms have excellent credentials. I recommend starting with trainers who specialize in your primary goal. Consider getting 2-3 sessions with a trainer to learn proper form before training independently.",
    supplement:
      "For your current goals, the supplement stack seems reasonable. Focus on: 1) Whey Protein, 2) Creatine Monohydrate, 3) Vitamin D3, 4) Omega-3. These are evidence-based and cost-effective.",
    default:
      "Great question! Based on your fitness data and current progress, here's my analysis: Your efforts are showing positive results. Keep maintaining consistency in your workouts and nutrition. Would you like specific advice on any particular aspect of your fitness journey?",
  };

  const creditCosts: { [key: string]: number } = {
    short: 1,
    medium: 3,
    long: 5,
  };

  const handleSendMessage = () => {
    if (!inputValue.trim() || userPlan.credits <= 0) return;

    // Determine message length and credits
    const messageLength = inputValue.length;
    let creditsNeeded = creditCosts.short;
    if (messageLength > 100) creditsNeeded = creditCosts.medium;
    if (messageLength > 200) creditsNeeded = creditCosts.long;

    if (userPlan.credits < creditsNeeded) {
      setMessages([
        ...messages,
        {
          id: Date.now().toString(),
          type: "ai",
          content: `You don't have enough credits for this request. You need ${creditsNeeded} credits but only have ${userPlan.credits}. Upgrade your plan to continue chatting!`,
          timestamp: new Date(),
        },
      ]);
      return;
    }

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Deduct credits
    setUserPlan({
      ...userPlan,
      credits: userPlan.credits - creditsNeeded,
    });

    // Simulate AI response delay
    setTimeout(() => {
      const keyword = inputValue.toLowerCase();
      let aiResponse = mockAIResponses.default;

      if (
        keyword.includes("progress") ||
        keyword.includes("track") ||
        keyword.includes("improve")
      )
        aiResponse = mockAIResponses.progress;
      else if (
        keyword.includes("diet") ||
        keyword.includes("nutrition") ||
        keyword.includes("food")
      )
        aiResponse = mockAIResponses.diet;
      else if (
        keyword.includes("gym") ||
        keyword.includes("facility") ||
        keyword.includes("location")
      )
        aiResponse = mockAIResponses.gym;
      else if (
        keyword.includes("workout") ||
        keyword.includes("exercise") ||
        keyword.includes("training")
      )
        aiResponse = mockAIResponses.workout;
      else if (
        keyword.includes("goal") ||
        keyword.includes("target") ||
        keyword.includes("muscle")
      )
        aiResponse = mockAIResponses.goal;
      else if (
        keyword.includes("trainer") ||
        keyword.includes("coach") ||
        keyword.includes("coach")
      )
        aiResponse = mockAIResponses.trainer;
      else if (
        keyword.includes("supplement") ||
        keyword.includes("protein") ||
        keyword.includes("creatine")
      )
        aiResponse = mockAIResponses.supplement;

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: aiResponse,
        timestamp: new Date(),
        creditsUsed: creditsNeeded,
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const upgradePlan = (newPlan: "Pro" | "Elite") => {
    const planCredits = {
      Pro: 200,
      Elite: 500,
    };

    setUserPlan({
      ...userPlan,
      name: newPlan,
      credits: planCredits[newPlan],
      maxCredits: planCredits[newPlan],
      messagesPerDay: newPlan === "Pro" ? 50 : 150,
      features:
        newPlan === "Pro"
          ? ["Advanced Analysis", "Personalized Plans", "Weekly Reports"]
          : [
              "Full Analysis",
              "Custom Programs",
              "Daily Reports",
              "Priority Support",
            ],
    });
    setShowPlanModal(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card border-b border-border py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-3 rounded-lg">
                <MessageCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="font-display text-3xl font-bold text-foreground">
                  AI Fitness Coach
                </h1>
                <p className="text-muted-foreground text-sm">
                  Personalized guidance based on your data
                </p>
              </div>
            </div>

            {/* Credit Info */}
            <div className="bg-secondary rounded-lg p-4 text-right">
              <div className="flex items-center gap-2 mb-2 justify-end">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="text-sm font-semibold text-foreground">
                  {userPlan.credits} / {userPlan.maxCredits}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{userPlan.name} Plan</p>
              {userPlan.credits < 10 && (
                <button
                  onClick={() => setShowPlanModal(true)}
                  className="text-xs text-primary hover:underline font-semibold"
                >
                  Upgrade →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        <div className="container mx-auto max-w-3xl">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xl rounded-lg p-4 ${
                  message.type === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-card border border-border rounded-bl-none"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
                <div className={`text-xs mt-2 flex items-center gap-2 ${
                  message.type === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                }`}>
                  <span>{new Date(message.timestamp).toLocaleTimeString()}</span>
                  {message.creditsUsed && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Zap className="h-3 w-3" />
                        {message.creditsUsed}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-card border border-border rounded-lg rounded-bl-none p-4">
                <div className="flex gap-2">
                  <div className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce" />
                  <div
                    className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <div
                    className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-card border-t border-border p-6">
        <div className="container mx-auto max-w-3xl">
          {userPlan.credits <= 0 ? (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-4 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-foreground mb-1">Out of Credits!</p>
                <p className="text-sm text-muted-foreground mb-3">
                  You've used all your credits for this month. Upgrade your plan to continue.
                </p>
                <button
                  onClick={() => setShowPlanModal(true)}
                  className="text-sm bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-all font-semibold"
                >
                  Upgrade Now
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask about your workout, diet, progress... (costs 1-5 credits)"
                className="flex-1 bg-background border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={isTyping}
              />
              <button
                onClick={handleSendMessage}
                disabled={isTyping || !inputValue.trim()}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center gap-2"
              >
                <Send className="h-4 w-4" />
                Send
              </button>
            </div>
          )}

          {/* Credit Info */}
          <div className="mt-4 text-xs text-muted-foreground flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-3 w-3" />
              <span>Short message = 1 credit | Medium = 3 credits | Long = 5 credits</span>
            </div>
          </div>
        </div>
      </div>

      {/* Plan Modal */}
      {showPlanModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-xl max-w-2xl w-full p-8 max-h-96 overflow-y-auto">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="h-6 w-6 text-primary" />
              <h2 className="font-display text-2xl font-bold text-foreground">Upgrade Your Plan</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {/* Starter */}
              <div
                className={`border-2 rounded-lg p-4 ${
                  userPlan.name === "Starter"
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
              >
                <h3 className="font-bold text-foreground mb-2">Starter</h3>
                <p className="text-primary font-bold text-2xl mb-3">50 Credits</p>
                <ul className="text-xs text-muted-foreground space-y-2 mb-4">
                  {["Basic Analysis", "Workout Tips", "Diet Suggestions"].map(
                    (feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-primary">✓</span> {feature}
                      </li>
                    )
                  )}
                </ul>
                {userPlan.name === "Starter" && (
                  <p className="text-xs text-primary font-semibold">Current Plan</p>
                )}
              </div>

              {/* Pro */}
              <div className="border-2 border-primary rounded-lg p-4 bg-primary/5 relative">
                <div className="absolute -top-3 left-4 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-bold">
                  POPULAR
                </div>
                <h3 className="font-bold text-foreground mb-2">Pro</h3>
                <p className="text-primary font-bold text-2xl mb-3">200 Credits</p>
                <ul className="text-xs text-muted-foreground space-y-2 mb-4">
                  {["Advanced Analysis", "Personalized Plans", "Weekly Reports"].map(
                    (feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-primary">✓</span> {feature}
                      </li>
                    )
                  )}
                </ul>
                <button
                  onClick={() => upgradePlan("Pro")}
                  className="w-full bg-primary text-primary-foreground py-2 rounded font-semibold text-sm hover:bg-primary/90 transition-all"
                >
                  Upgrade to Pro
                </button>
              </div>

              {/* Elite */}
              <div className="border-2 border-border rounded-lg p-4">
                <h3 className="font-bold text-foreground mb-2">Elite</h3>
                <p className="text-primary font-bold text-2xl mb-3">500 Credits</p>
                <ul className="text-xs text-muted-foreground space-y-2 mb-4">
                  {[
                    "Full Analysis",
                    "Custom Programs",
                    "Daily Reports",
                    "Priority Support",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-primary">✓</span> {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => upgradePlan("Elite")}
                  className="w-full bg-primary text-primary-foreground py-2 rounded font-semibold text-sm hover:bg-primary/90 transition-all"
                >
                  Upgrade to Elite
                </button>
              </div>
            </div>

            <button
              onClick={() => setShowPlanModal(false)}
              className="w-full border border-border text-foreground py-2 rounded font-semibold text-sm hover:border-primary/50 transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChat;

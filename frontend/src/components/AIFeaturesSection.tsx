import { motion } from "framer-motion";
import { Brain, Dumbbell, Salad, MapPin, TrendingUp, UserCheck, Sparkles, Target } from "lucide-react";

const aiFeatures = [
  {
    icon: Brain,
    title: "AI Workout Generator",
    desc: "Get personalized workout plans tailored to your goals, equipment, and fitness level — powered by AI.",
  },
  {
    icon: Salad,
    title: "AI Diet Planner",
    desc: "Receive custom meal plans based on your calorie targets, dietary restrictions, and activity level.",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    desc: "Log weight, body fat, and workouts. Visualize your transformation with interactive charts.",
  },
  {
    icon: MapPin,
    title: "Nearby Gyms Finder",
    desc: "Discover gyms near you with ratings, hours, and contact details using your location.",
  },
  {
    icon: UserCheck,
    title: "Certified Trainers",
    desc: "Browse expert trainers with verified certifications, specialties, and years of experience.",
  },
  {
    icon: Target,
    title: "Goal-Based Plans",
    desc: "Whether it's weight loss, muscle gain, or endurance — AI adapts everything to your specific goal.",
  },
];

const AIFeaturesSection = () => (
  <section id="ai-features" className="py-24">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-primary font-display text-xs tracking-widest uppercase">Powered by AI</span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
          SMART FITNESS <span className="text-primary">FEATURES</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Our AI analyzes your body metrics, goals, and preferences to create the perfect fitness journey — just for you.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {aiFeatures.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group bg-card border border-border rounded-xl p-8 hover:border-primary/50 hover:shadow-[var(--shadow-glow)] transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
              <f.icon className="text-primary" size={24} />
            </div>
            <h3 className="font-display text-lg font-semibold mb-2">{f.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AIFeaturesSection;

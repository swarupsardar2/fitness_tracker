import { motion } from "framer-motion";
import { Target, Brain, Flame } from "lucide-react";

const steps = [
  { icon: Target, num: "01", title: "Enter Your Goal", desc: "Tell us your fitness goal — weight loss, muscle gain, endurance, or general fitness." },
  { icon: Brain, num: "02", title: "AI Generates Your Plan", desc: "Our AI creates a personalized workout and diet plan tailored to your body and preferences." },
  { icon: Flame, num: "03", title: "Start Training", desc: "Follow your plan, track your progress, and watch your transformation unfold." },
];

const HowItWorksSection = () => (
  <section className="py-28">
    <div className="container mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center font-display text-4xl md:text-5xl font-bold mb-4"
      >
        HOW IT <span className="text-primary">WORKS</span>
      </motion.h2>
      <p className="text-center text-muted-foreground mb-16 max-w-md mx-auto">
        Three simple steps to start your AI-powered fitness journey.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center relative"
          >
            <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 relative">
              <s.icon className="text-primary" size={32} />
              <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-primary-foreground font-display text-sm font-bold flex items-center justify-center shadow-[0_0_15px_rgba(255,106,0,0.4)]">
                {s.num}
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-10 right-[-2rem] w-8 border-t-2 border-dashed border-primary/30" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;

import { motion } from "framer-motion";
import { Dumbbell, Users, Clock, Flame } from "lucide-react";

const features = [
  { icon: Dumbbell, title: "Elite Equipment", desc: "State-of-the-art machines and free weights for every level." },
  { icon: Users, title: "Expert Coaches", desc: "Certified trainers with 10+ years of competitive experience." },
  { icon: Clock, title: "24/7 Access", desc: "Train on your schedule — we never close." },
  { icon: Flame, title: "HIIT & Cardio", desc: "High-intensity classes designed to torch fat and build endurance." },
];

const FeaturesSection = () => (
  <section id="programs" className="py-24 bg-secondary">
    <div className="container mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center font-display text-4xl md:text-5xl font-bold mb-4"
      >
        WHY <span className="text-primary">IRONFORGE</span>
      </motion.h2>
      <p className="text-center text-muted-foreground mb-16 max-w-md mx-auto">
        Everything you need to transform your body and mind under one roof.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-lg p-8 text-center hover:shadow-[var(--shadow-glow)] transition-shadow duration-300"
          >
            <f.icon className="mx-auto mb-4 text-primary" size={36} />
            <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-muted-foreground text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Alex Rivera", text: "IronForge completely changed my approach to fitness. The coaches genuinely care about your progress.", role: "Member since 2022" },
  { name: "Jordan Lee", text: "Best gym I've ever been to. The 24/7 access and community vibe keep me coming back every single day.", role: "Member since 2023" },
  { name: "Sam Patel", text: "Lost 30 lbs in 4 months with the Pro plan. The nutrition guidance alone is worth every penny.", role: "Member since 2024" },
];

const TestimonialsSection = () => (
  <section className="py-24">
    <div className="container mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center font-display text-4xl md:text-5xl font-bold mb-16"
      >
        MEMBER <span className="text-primary">STORIES</span>
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card border border-border rounded-lg p-8"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, j) => (
                <Star key={j} size={14} className="fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">"{t.text}"</p>
            <div>
              <p className="font-display font-semibold text-sm">{t.name}</p>
              <p className="text-muted-foreground text-xs">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;

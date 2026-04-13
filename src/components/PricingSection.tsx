import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: 0,
    features: ["Basic workout plans", "Progress tracking", "Nearby gyms", "Community access"],
    popular: false,
  },
  {
    name: "Pro",
    price: 29,
    features: ["Everything in Free", "AI workout generator", "AI diet planner", "Certified trainers", "Priority support"],
    popular: true,
  },
  {
    name: "Premium",
    price: 59,
    features: ["Everything in Pro", "Unlimited AI plans", "1-on-1 coaching", "Advanced analytics", "Custom meal plans"],
    popular: false,
  },
];

const PricingSection = () => (
  <section id="pricing" className="py-28 bg-secondary">
    <div className="container mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center font-display text-4xl md:text-5xl font-bold mb-4"
      >
        CHOOSE YOUR <span className="text-primary">PLAN</span>
      </motion.h2>
      <p className="text-center text-muted-foreground mb-16 max-w-md mx-auto">
        No contracts. Cancel anytime. Start with the free plan.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-xl p-8 flex flex-col transition-all duration-300 ${
              plan.popular
                ? "bg-card border-2 border-primary shadow-[0_0_40px_rgba(255,106,0,0.2)] scale-105"
                : "bg-card border border-border hover:border-primary/30"
            }`}
          >
            {plan.popular && (
              <span className="text-xs font-display uppercase tracking-widest text-primary mb-2">Most Popular</span>
            )}
            <h3 className="font-display text-2xl font-bold mb-1">{plan.name}</h3>
            <p className="mb-6">
              <span className="font-display text-4xl font-bold text-primary">${plan.price}</span>
              <span className="text-muted-foreground text-sm">/mo</span>
            </p>
            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check size={16} className="text-primary flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="/auth"
              className={`text-center font-display text-sm font-semibold uppercase tracking-wider px-6 py-3 rounded-lg transition-all duration-200 ${
                plan.popular
                  ? "bg-primary text-primary-foreground hover:scale-105 shadow-[0_0_20px_rgba(255,106,0,0.3)]"
                  : "border border-foreground/30 text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              Get Started
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingSection;

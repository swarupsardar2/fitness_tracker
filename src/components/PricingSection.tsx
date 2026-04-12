import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: 29,
    features: ["Gym floor access", "Locker room", "1 guest pass/month", "Mobile app"],
    popular: false,
  },
  {
    name: "Pro",
    price: 59,
    features: ["Everything in Starter", "All group classes", "Personal training (2x/mo)", "Nutrition guidance", "Sauna & recovery"],
    popular: true,
  },
  {
    name: "Elite",
    price: 99,
    features: ["Everything in Pro", "Unlimited PT sessions", "Priority booking", "Meal plan", "Merch kit"],
    popular: false,
  },
];

const PricingSection = () => (
  <section id="pricing" className="py-24 bg-secondary">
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
        No contracts. Cancel anytime. Start with a free 7-day trial.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-lg p-8 flex flex-col ${
              plan.popular
                ? "bg-card border-2 border-primary shadow-[var(--shadow-glow)] scale-105"
                : "bg-card border border-border"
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
              href="#contact"
              className={`text-center font-display text-sm font-semibold uppercase tracking-wider px-6 py-3 rounded transition-opacity ${
                plan.popular
                  ? "bg-primary text-primary-foreground hover:opacity-90"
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

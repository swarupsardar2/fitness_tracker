import { motion } from "framer-motion";

const CTASection = () => (
  <section className="py-28 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
    <div className="relative z-10 container mx-auto px-4 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-4xl md:text-6xl font-bold mb-6"
      >
        START YOUR<br />
        <span className="text-primary">TRANSFORMATION</span> TODAY
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground text-lg max-w-lg mx-auto mb-10"
      >
        Join thousands of athletes using AI to reach their fitness goals faster than ever.
      </motion.p>
      <motion.a
        href="/auth"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="inline-block bg-primary text-primary-foreground font-display text-lg font-bold uppercase tracking-wider px-14 py-5 rounded-xl hover:scale-105 transition-transform duration-200 shadow-[0_0_40px_rgba(255,106,0,0.4)] hover:shadow-[0_0_60px_rgba(255,106,0,0.6)]"
      >
        Join Now
      </motion.a>
    </div>
  </section>
);

export default CTASection;

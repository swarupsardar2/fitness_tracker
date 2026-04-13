import { motion } from "framer-motion";
import heroImg from "@/assets/hero-gym.jpg";
import maleAthlete from "@/assets/male-athlete.jpg";
import femaleAthlete from "@/assets/female-athlete.jpg";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img src={heroImg} alt="Dark gym interior with orange accent lighting" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-background/70" />
    <div className="relative z-10 container mx-auto px-4 text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-primary font-display text-sm md:text-base tracking-[0.3em] mb-4"
      >
        UNLEASH YOUR POTENTIAL
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
      >
        FORGE YOUR<br />
        <span className="text-primary">STRONGEST</span> SELF
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-muted-foreground max-w-xl mx-auto mb-8 text-lg"
      >
        Elite training, world-class equipment, and a community that pushes you beyond limits.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
      >
        <a href="#pricing" className="bg-primary text-primary-foreground font-display text-base font-semibold uppercase tracking-wider px-8 py-3.5 rounded hover:opacity-90 transition-opacity">
          Start Free Trial
        </a>
        <a href="#programs" className="border border-foreground/30 text-foreground font-display text-base font-semibold uppercase tracking-wider px-8 py-3.5 rounded hover:border-primary hover:text-primary transition-colors">
          View Programs
        </a>
      </motion.div>

      {/* Athlete Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="flex justify-center items-end gap-6 md:gap-10 max-w-2xl mx-auto"
      >
        <div className="relative w-1/2 max-w-[280px] rounded-xl overflow-hidden border-2 border-primary/30 shadow-[0_0_40px_rgba(255,107,0,0.15)]">
          <img src={maleAthlete} alt="Male athlete with great physique in gym" width={896} height={1152} className="w-full h-auto object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <p className="absolute bottom-3 left-0 right-0 text-center font-display text-sm tracking-widest text-primary font-semibold">STRENGTH</p>
        </div>
        <div className="relative w-1/2 max-w-[280px] rounded-xl overflow-hidden border-2 border-primary/30 shadow-[0_0_40px_rgba(255,107,0,0.15)]">
          <img src={femaleAthlete} alt="Female athlete with great physique in gym" width={896} height={1152} className="w-full h-auto object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <p className="absolute bottom-3 left-0 right-0 text-center font-display text-sm tracking-widest text-primary font-semibold">POWER</p>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;

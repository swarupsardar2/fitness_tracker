import { motion } from "framer-motion";
import heroImg from "@/assets/hero-gym.jpg";
import maleAthlete from "@/assets/male-athlete.jpg";
import femaleAthlete from "@/assets/female-athlete.jpg";
import logo from "@/assets/logo.png";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img src={heroImg} alt="Dark gym interior with orange accent lighting" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-black/75" />
    <div className="relative z-10 container mx-auto px-4 text-center py-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="flex justify-center mb-8"
      >
        <img src={logo} alt="IronForge Logo" className="h-20 md:h-28 w-auto drop-shadow-[0_0_30px_rgba(255,107,0,0.4)]" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-primary font-display text-sm md:text-base tracking-[0.3em] mb-6"
      >
        AI-POWERED FITNESS TRACKER
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
      >
        FORGE YOUR<br />
        <span className="text-primary">STRONGEST</span> SELF
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-muted-foreground max-w-xl mx-auto mb-10 text-lg md:text-xl"
      >
        Train smarter. Get results faster with AI-powered workouts.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="flex flex-col sm:flex-row gap-5 justify-center mb-16"
      >
        <a
          href="/auth"
          className="bg-primary text-primary-foreground font-display text-base font-semibold uppercase tracking-wider px-10 py-4 rounded-lg hover:scale-105 transition-transform duration-200 shadow-[0_0_25px_rgba(255,106,0,0.4)] hover:shadow-[0_0_40px_rgba(255,106,0,0.6)]"
        >
          Get Started Free
        </a>
        <a
          href="#ai-features"
          className="border-2 border-foreground/30 text-foreground font-display text-base font-semibold uppercase tracking-wider px-10 py-4 rounded-lg hover:border-primary hover:text-primary transition-all duration-200"
        >
          Explore AI Features
        </a>
      </motion.div>

      {/* Athlete Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="flex justify-center items-end gap-6 md:gap-10 max-w-2xl mx-auto"
      >
        <div className="relative w-1/2 max-w-[280px] rounded-xl overflow-hidden border-2 border-primary/30 shadow-[0_0_40px_rgba(255,107,0,0.15)]">
          <img src={maleAthlete} alt="Male athlete with great physique in gym" width={896} height={1152} className="w-full h-auto object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <p className="absolute bottom-3 left-0 right-0 text-center font-display text-sm tracking-widest text-primary font-semibold">STRENGTH</p>
        </div>
        <div className="relative w-1/2 max-w-[280px] rounded-xl overflow-hidden border-2 border-primary/30 shadow-[0_0_40px_rgba(255,107,0,0.15)]">
          <img src={femaleAthlete} alt="Female athlete with great physique in gym" width={896} height={1152} className="w-full h-auto object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <p className="absolute bottom-3 left-0 right-0 text-center font-display text-sm tracking-widest text-primary font-semibold">POWER</p>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;

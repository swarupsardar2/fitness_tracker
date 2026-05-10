import { motion } from "framer-motion";

const classes = [
  { time: "06:00", name: "Power Lifting", trainer: "Mike Ross", duration: "60 min" },
  { time: "08:00", name: "HIIT Burn", trainer: "Sarah Chen", duration: "45 min" },
  { time: "10:00", name: "Yoga Flow", trainer: "Lisa Park", duration: "60 min" },
  { time: "12:00", name: "CrossFit WOD", trainer: "Jake Torres", duration: "50 min" },
  { time: "17:00", name: "Boxing Fundamentals", trainer: "Dave King", duration: "60 min" },
  { time: "19:00", name: "Strength & Conditioning", trainer: "Mike Ross", duration: "75 min" },
];

const ScheduleSection = () => (
  <section id="schedule" className="py-24">
    <div className="container mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center font-display text-4xl md:text-5xl font-bold mb-4"
      >
        TODAY'S <span className="text-primary">SCHEDULE</span>
      </motion.h2>
      <p className="text-center text-muted-foreground mb-12 max-w-md mx-auto">
        Drop in to any class — first session is always free.
      </p>
      <div className="max-w-3xl mx-auto space-y-3">
        {classes.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between bg-card rounded-lg px-6 py-4 hover:border-primary border border-border transition-colors"
          >
            <div className="flex items-center gap-6">
              <span className="font-display text-primary text-lg font-semibold w-16">{c.time}</span>
              <div>
                <p className="font-display text-base font-semibold">{c.name}</p>
                <p className="text-muted-foreground text-xs">{c.trainer}</p>
              </div>
            </div>
            <span className="text-muted-foreground text-sm hidden sm:block">{c.duration}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ScheduleSection;

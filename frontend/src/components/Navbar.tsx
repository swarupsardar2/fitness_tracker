import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";
import { useAuth } from "@/contexts/AuthContext";

const navItems = ["Programs", "AI Features", "Trainers", "Pricing", "Contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <a href="/" className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="IronForge Logo" className="h-14 w-auto" />
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="relative text-sm font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-[-4px] after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
        <a href="/auth" className="hidden md:inline-block bg-primary text-primary-foreground font-display text-sm font-semibold uppercase tracking-wider px-6 py-2.5 rounded hover:opacity-90 transition-opacity shadow-[0_0_15px_rgba(255,106,0,0.3)]">
          Join Now
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-background border-t border-border overflow-hidden"
          >
            <ul className="flex flex-col items-center gap-4 py-6">
              {navItems.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(" ", "-")}`} onClick={() => setOpen(false)} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">
                    {item}
                  </a>
                </li>
              ))}
              <li>
                <a href="/auth" className="bg-primary text-primary-foreground font-display text-sm font-semibold uppercase tracking-wider px-6 py-2.5 rounded shadow-[0_0_15px_rgba(255,106,0,0.3)]">
                  Join Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

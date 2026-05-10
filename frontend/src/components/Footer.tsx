import logo from "@/assets/logo.png";
import { Instagram, Twitter, Youtube, Facebook } from "lucide-react";

const socialLinks = [
  { icon: Instagram, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Youtube, href: "#" },
  { icon: Facebook, href: "#" },
];

const Footer = () => (
  <footer id="contact" className="bg-secondary border-t border-border py-16">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <img src={logo} alt="IronForge Logo" className="h-20 w-auto mb-3" />
          <p className="text-muted-foreground text-sm">AI-powered fitness tracking. Your transformation starts here.</p>
          <div className="flex gap-3 mt-4">
            {socialLinks.map(({ icon: Icon, href }, i) => (
              <a key={i} href={href} className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold text-sm mb-3 tracking-wider">PRODUCT</h4>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li><a href="#ai-features" className="hover:text-primary transition-colors">AI Features</a></li>
            <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
            <li><a href="#programs" className="hover:text-primary transition-colors">Programs</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold text-sm mb-3 tracking-wider">COMPANY</h4>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
            <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold text-sm mb-3 tracking-wider">CONTACT</h4>
          <p className="text-muted-foreground text-sm">hello@ironforge.ai</p>
          <p className="text-muted-foreground text-sm">(555) 123-4567</p>
        </div>
      </div>
      <div className="border-t border-border mt-12 pt-6 text-center text-muted-foreground text-xs">
        © 2026 IronForge. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;

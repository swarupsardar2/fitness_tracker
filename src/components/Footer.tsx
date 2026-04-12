const Footer = () => (
  <footer id="contact" className="bg-secondary border-t border-border py-16">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-display text-xl font-bold text-primary mb-2">IRON<span className="text-foreground">FORGE</span></h3>
          <p className="text-muted-foreground text-sm">Forging strength since 2018. Your transformation starts here.</p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-sm mb-3 tracking-wider">HOURS</h4>
          <p className="text-muted-foreground text-sm">Open 24/7</p>
          <p className="text-muted-foreground text-sm">Front desk: 6AM – 10PM</p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-sm mb-3 tracking-wider">LOCATION</h4>
          <p className="text-muted-foreground text-sm">742 Iron Street</p>
          <p className="text-muted-foreground text-sm">Downtown, CA 90210</p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-sm mb-3 tracking-wider">CONTACT</h4>
          <p className="text-muted-foreground text-sm">hello@ironforge.com</p>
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

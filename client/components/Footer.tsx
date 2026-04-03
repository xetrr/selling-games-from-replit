import { Link } from "react-router-dom";
import { Facebook, MessageCircle, Mail, MapPin, Gamepad2 } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card/60 border-t border-border/60 mt-20">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <svg viewBox="0 0 64 64" className="w-7 h-7 flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="footer-g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6"/>
                    <stop offset="100%" stopColor="#10D98B"/>
                  </linearGradient>
                </defs>
                <rect width="64" height="64" rx="14" fill="#0a0e1a"/>
                <path d="M12 44 L18 24 L26 34 L32 18 L38 34 L46 24 L52 44 Z" fill="url(#footer-g)" opacity="0.95"/>
                <rect x="11" y="44" width="42" height="5" rx="2.5" fill="url(#footer-g)" opacity="0.95"/>
                <circle cx="18" cy="24" r="3" fill="#10D98B"/>
                <circle cx="32" cy="18" r="3" fill="#ffffff"/>
                <circle cx="46" cy="24" r="3" fill="#8B5CF6"/>
              </svg>
              <h3 className="text-base font-black gradient-text">GAMERS HEAVEN</h3>
            </div>
            <p className="text-sm text-foreground/55 mb-6">
              Your premier destination for game data, hard drives, and gaming accessories. Gaming paradise awaits.
            </p>
            <div className="space-y-3">
              <p className="text-xs font-black tracking-[0.25em] uppercase text-primary mb-3">Follow Us</p>
              <div className="flex gap-3">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-muted rounded-lg hover:bg-blue-500/20 transition-colors" aria-label="Facebook">
                  <Facebook className="w-4 h-4 text-foreground/60 hover:text-blue-400 transition-colors" />
                </a>
                <a href="https://wa.me/201559665337" target="_blank" rel="noopener noreferrer" className="p-2 bg-muted rounded-lg hover:bg-green-500/20 transition-colors" aria-label="WhatsApp">
                  <MessageCircle className="w-4 h-4 text-foreground/60 hover:text-green-400 transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[10px] font-black tracking-[0.25em] uppercase text-primary mb-6">Navigation</h3>
            <ul className="space-y-2.5">
              {[
                { to: "/games", icon: <Gamepad2 className="w-3 h-3" />, label: "Game Data" },
                { to: "/harddisks", icon: null, label: "Hard Drives" },
                { to: "/accessories", icon: null, label: "Accessories" },
                { to: "/favorites", icon: null, label: "My Favorites" },
                { to: "/contact", icon: null, label: "Contact Us" },
              ].map(({ to, icon, label }) => (
                <li key={to}>
                  <Link to={to} className="text-xs font-medium text-foreground/55 hover:text-foreground transition-colors flex items-center gap-2">
                    {icon}{label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[10px] font-black tracking-[0.25em] uppercase text-primary mb-6">Get In Touch</h3>
            <ul className="space-y-3">
              <li>
                <a href="https://wa.me/201559665337" target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-foreground/55 hover:text-foreground transition-colors flex items-center gap-2">
                  <MessageCircle className="w-3 h-3 text-primary" />01559665337
                </a>
              </li>
              <li>
                <a href="mailto:gamersheaven@gmail.com" className="text-xs font-medium text-foreground/55 hover:text-foreground transition-colors flex items-center gap-2">
                  <Mail className="w-3 h-3 text-primary" />gamersheaven@gmail.com
                </a>
              </li>
              <li>
                <a href="https://maps.app.goo.gl/9WUL7GCnYtNTj23U7" target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-foreground/55 hover:text-foreground transition-colors flex items-center gap-2">
                  <MapPin className="w-3 h-3 text-primary" />Cairo, Egypt
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[10px] font-black tracking-[0.25em] uppercase text-primary mb-6">Stay Updated</h3>
            <p className="text-xs text-foreground/55 mb-4">Subscribe to get the latest game releases and exclusive offers.</p>
            <div className="flex flex-col gap-2">
              <input type="email" placeholder="Your email" className="w-full px-3 py-2 text-xs bg-muted border border-border rounded-lg text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-1 focus:ring-primary" />
              <button className="w-full px-3 py-2 text-xs font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="border-t border-border/40 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-foreground/40">
          <p>© {currentYear} Gamers Heaven. All rights reserved.</p>
          <p>Made with passion for gaming</p>
        </div>
      </div>
    </footer>
  );
}

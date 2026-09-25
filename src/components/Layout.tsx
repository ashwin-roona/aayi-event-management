import { Link, useLocation } from "@tanstack/react-router";
import { Moon, Sun, Menu, X, Instagram, Facebook, Youtube, MapPin, Mail, Phone } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useTheme } from "./ThemeProvider";
import aayiLogo from "/images/aayi-logo.png"

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

function Navbar() {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/60 border-b border-primary/20">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-serif text-xl font-semibold">
          <img src={aayiLogo} alt="AAYI LOGO" style={{ width: "65px" }} />
        </Link>
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`text-sm transition-colors hover:text-primary relative py-1 ${pathname === l.to ? "text-primary" : "text-foreground/80"}`}
              >
                {l.label}
                {pathname === l.to && <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="p-2 rounded-full hover:bg-primary/10 transition-colors"
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <Link to="/contact" className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:scale-105 hover:glow-primary transition-all">
            Inquire Now
          </Link>
          <button className="md:hidden p-2" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-primary" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden border-t border-primary/20 bg-background/95 backdrop-blur-xl animate-fade-in">
          <ul className="px-6 py-4 space-y-3">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={() => setOpen(false)} className={`block py-2 ${pathname === l.to ? "text-primary" : ""}`}>{l.label}</Link>
              </li>
            ))}
            <li><Link to="/contact" onClick={() => setOpen(false)} className="block py-2 px-4 rounded-full bg-primary text-primary-foreground text-center">Inquire Now</Link></li>
          </ul>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-32 border-t-2 border-primary/60 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="font-serif text-2xl mb-3"><img src={aayiLogo} alt="AAYI LOGO" style={{ width: "150px" }} /></div>
          <p className="text-sm text-muted-foreground">Crafting extraordinary moments with timeless elegance and modern sophistication.</p>
          <div className="flex gap-3 mt-4">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="p-2 rounded-full border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {links.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-primary transition-colors">{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Event Design</li><li>Destination Planning</li><li>Floral Artistry</li><li>Coordination</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Stay in Touch</h4>
          <p className="text-sm text-muted-foreground mb-3">Inspiration in your inbox.</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" className="flex-1 px-3 py-2 rounded-md bg-input border border-border text-sm focus:outline-none focus:border-primary" />
            <button className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm hover:glow-primary transition-all">Join</button>
          </form>
          <div className="mt-4 space-y-1 text-xs text-muted-foreground">
            <div className="flex items-center gap-2"><Mail className="w-3 h-3 text-primary" /> hello@AAYI.co</div>
            <div className="flex items-center gap-2"><Phone className="w-3 h-3 text-primary" /> +1 (555) 010-2025</div>
            <div className="flex items-center gap-2"><MapPin className="w-3 h-3 text-primary" /> New York · Paris · Bali</div>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} AAYI. Crafted with passion.
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none -z-10" />
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
    </div>
  );
}

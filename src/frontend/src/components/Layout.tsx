import { Link, useLocation } from "@tanstack/react-router";
import { Droplets, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact", to: "/contact" },
];

const ocidMap: Record<string, string> = {
  "/": "nav.home.link",
  "/services": "nav.services.link",
  "/about": "nav.about.link",
  "/reviews": "nav.reviews.link",
  "/contact": "nav.contact.link",
};

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-card border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-blue-gradient rounded-lg flex items-center justify-center shadow-brand">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <span
                className={`font-display font-bold text-lg tracking-tight ${
                  isScrolled ? "text-foreground" : "text-white"
                }`}
              >
                Target Plumbing
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={ocidMap[link.to]}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? isScrolled
                      ? "bg-blue-pale text-blue-brand"
                      : "bg-white/15 text-white"
                    : isScrolled
                      ? "text-muted-foreground hover:text-foreground hover:bg-muted"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+17132910495"
              data-ocid="nav.call_now.button"
              className="hidden sm:flex items-center gap-2 bg-blue-gradient text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-brand hover:opacity-90 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden md:inline">Call Now</span>
              <span className="md:hidden">Call</span>
            </a>
            <button
              type="button"
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled
                  ? "text-foreground hover:bg-muted"
                  : "text-white hover:bg-white/10"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-border shadow-navy overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  data-ocid={ocidMap[link.to]}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    location.pathname === link.to
                      ? "bg-blue-pale text-blue-brand"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+17132910495"
                className="flex items-center justify-center gap-2 bg-blue-gradient text-white px-4 py-3 rounded-xl text-sm font-semibold mt-3"
              >
                <Phone className="w-4 h-4" />
                Call Now: +1 713-291-0495
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-navy-gradient text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center">
                <Droplets className="w-5 h-5 text-blue-light" />
              </div>
              <span className="font-display font-bold text-xl">
                Target Plumbing
              </span>
            </div>
            <p className="text-white/65 text-sm leading-relaxed max-w-sm mb-6">
              Professional residential & commercial plumbing services in
              Houston, TX. Fast, reliable, and guaranteed.
            </p>
            <a
              href="tel:+17132910495"
              data-ocid="footer.call_now.button"
              className="inline-flex items-center gap-2 bg-white text-navy-deep px-5 py-3 rounded-xl font-semibold text-sm hover:bg-blue-pale transition-colors"
            >
              <Phone className="w-4 h-4" />
              +1 713-291-0495
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-white/40 mb-4">
              Navigation
            </h4>
            <nav className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-sm text-white/65 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-white/40 mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-white/65">
              <p>
                2870 Gessner Rd Unit C013
                <br />
                Houston, TX 77080
              </p>
              <a
                href="tel:+17132910495"
                className="block hover:text-white transition-colors"
              >
                +1 713-291-0495
              </a>
              <div>
                <p className="text-white/40 text-xs uppercase tracking-wide mb-1">
                  Hours
                </p>
                <p>Mon–Fri: 7am – 7pm</p>
                <p>Sat: 8am – 5pm</p>
                <p className="text-blue-light">Emergency: 24/7</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {year} Target Plumbing. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with ♥ using{" "}
            <a
              href={caffeineUrl}
              className="hover:text-white/70 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

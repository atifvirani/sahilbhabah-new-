import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSiteSettings } from "@/hooks/use-site-settings";

const NAV_LINKS = [
  { hi: "होम", en: "Home", href: "/" },
  { hi: "अपडेट्स", en: "Updates", href: "/updates" },
  { hi: "गैलरी", en: "Gallery", href: "/gallery" },
  { hi: "कार्यक्रम", en: "Events", href: "/events" },
  { hi: "जन संवाद", en: "Jan Samvad", href: "/jan-samvad" },
  { hi: "परिचय", en: "About", href: "/about" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { settings } = useSiteSettings();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b",
          scrolled 
            ? "bg-white/80 backdrop-blur-lg border-border/50 shadow-sm" 
            : "bg-white border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform overflow-hidden">
                <img 
                  src={settings.hero_image_url || `${import.meta.env.BASE_URL}images/sahil-bhabha-hero.png`} 
                  alt="Sahil Bhabha Logo" 
                  onError={(e) => {
                    // Fallback to text if image is missing
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.nextElementSibling) {
                      (target.nextElementSibling as HTMLElement).style.display = 'block';
                    }
                  }}
                  className="w-full h-full object-cover object-top" 
                />
                <span className="text-white font-bold text-xl leading-none hidden">S</span>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-foreground">
                {t("साहिल ", "Sahil ")}<span className="text-primary">{t("भाभा", "Bhabha")}</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-[15px] font-semibold transition-colors hover:text-primary relative py-2",
                    location === link.href ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {t(link.hi, link.en)}
                  {location === link.href && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 inset-x-0 h-0.5 bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
              
              {/* Language Toggle */}
              <button
                onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
                className="flex items-center gap-1 bg-muted/50 hover:bg-muted border border-border px-3 py-1.5 rounded-full text-xs font-bold transition-colors"
                title={language === 'hi' ? 'Switch to English' : 'हिंदी में बदलें'}
              >
                <span className={cn("transition-colors", language === 'en' ? "text-primary" : "text-muted-foreground")}>EN</span>
                <span className="text-border">|</span>
                <span className={cn("transition-colors", language === 'hi' ? "text-primary" : "text-muted-foreground")}>HI</span>
              </button>

              <Link
                href="/jan-samvad"
                className="ml-2 px-6 py-2.5 rounded-full font-bold bg-primary text-white hover:bg-accent transition-colors shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transform duration-200"
              >
                {t("जुड़ें", "Join")}
              </Link>
            </nav>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 -mr-2 text-foreground hover:bg-muted rounded-xl transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-20 bg-white border-b border-border/50 shadow-xl z-40 md:hidden overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-3 rounded-xl font-semibold text-lg transition-colors",
                    location === link.href
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  {t(link.hi, link.en)}
                </Link>
              ))}
              <div className="pt-4 mt-2 border-t border-border flex flex-col gap-4">
                <button
                  onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
                  className="flex justify-center items-center gap-2 bg-muted/50 border border-border w-full py-3 rounded-xl font-bold transition-colors"
                >
                  <span className={cn(language === 'en' ? "text-primary" : "text-muted-foreground")}>English</span>
                  <span>/</span>
                  <span className={cn(language === 'hi' ? "text-primary" : "text-muted-foreground")}>हिंदी</span>
                </button>
                <Link
                  href="/jan-samvad"
                  className="flex justify-center w-full px-4 py-3 rounded-xl font-bold bg-primary text-white shadow-md"
                >
                  {t("अभी जुड़ें", "Join Now")}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

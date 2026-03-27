import { Link } from "wouter";
import { Phone } from "lucide-react";
import { Facebook, Instagram, Twitter, Mail, MapPin } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-site-settings";

export function Footer() {
  const { settings } = useSiteSettings();

  return (
    <footer className="bg-foreground text-white border-t-4 border-primary pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform overflow-hidden shrink-0 border border-white/10">
                <img
                  src={settings.hero_image_url || `${import.meta.env.BASE_URL}images/sahil-bhabha-hero.png`}
                  alt="Sahil Bhabha Logo"
                  onError={(e) => {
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
              <span className="font-extrabold text-2xl tracking-tight text-white">
                साहिल <span className="text-primary">भाभा</span>
              </span>
            </Link>
            <p className="text-white/60 font-medium text-sm leading-relaxed max-w-xs">
              BJYM जिला सोशल मीडिया प्रभारी, बिलासपुर। युवा नेतृत्व और नई सोच के साथ छत्तीसगढ़ के विकास के लिए समर्पित।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">महत्वपूर्ण लिंक</h3>
            <ul className="space-y-3">
              {[
                { label: "होम", href: "/" },
                { label: "ताज़ा अपडेट्स", href: "/updates" },
                { label: "गैलरी", href: "/gallery" },
                { label: "कार्यक्रम", href: "/events" },
                { label: "परिचय", href: "/about" },
                { label: "जन संवाद", href: "/jan-samvad" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-primary transition-colors font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">संपर्क करें</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="font-medium text-sm">बिलासपुर, छत्तीसगढ़, भारत</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="mailto:sahilbhabha@gmail.com"
                  className="font-medium text-sm hover:text-primary transition-colors"
                >
                  sahilbhabha@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="tel:+918249439483"
                  className="font-medium text-sm hover:text-primary transition-colors"
                >
                  +91 8249439483
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-8">
              <a href="https://instagram.com/sahil_bhabha_bjym" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:-translate-y-1 transition-all text-white" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com/sahilbhabhabjym" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:-translate-y-1 transition-all text-white" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://twitter.com/BhabhaSahil" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:-translate-y-1 transition-all text-white" aria-label="Twitter/X">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50 font-medium">
          <div className="text-primary/70 hover:text-primary transition-colors">
            <p>© {new Date().getFullYear()} साहिल भाभा — All Rights Reserved.</p>
            <p className="text-white/35">
              Made with by{" "}
              <a
                href="tel:+918249439483"
                className="text-primary/70 hover:text-primary transition-colors"
              >
                Mohammed Atif
              </a>
              {" · "}

            </p>
          </div>
          <div className="flex items-center gap-4">
            <span>युवा जोहार</span>
            <span>•</span>
            <span>छत्तीसगढ़</span>
            <span>•</span>
            <Link
              href="/license"
              className="text-primary/70 hover:text-primary transition-colors underline underline-offset-2"
            >
              License
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Phone, MapPin, MessageCircle } from "lucide-react";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";

const quickLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Reserve", href: "#reserve" },
  { label: "Contact", href: "#contact" },
];

export function ContactFooter() {
  return (
    <footer id="contact" className="bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
              A Lo Cubano
            </h3>
            <p className="text-foreground/50 text-sm leading-relaxed mb-6">
              Authentic Cuban cuisine in the heart of Makindye. Where every meal
              tells a story.
            </p>
            <a
              href="https://wa.me/256773202174?text=Hi%20A%20Lo%20Cubano!%20I'd%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#22c55e] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
            >
              <SiWhatsapp className="w-4 h-4" />
              Order on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-foreground/50 hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+256773202174"
                  className="flex items-center gap-2 text-foreground/50 hover:text-primary text-sm transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-accent" />
                  +256 773 202 174
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Bulaimu+Kibirige+Road+Makindye+Kampala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-foreground/50 hover:text-primary text-sm transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
                  Bulaimu Kibirige Road, Makindye, Kampala
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/256773202174"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-foreground/50 hover:text-primary text-sm transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-accent" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Opening Hours
            </h4>
            <div className="text-foreground/50 text-sm space-y-2">
              <p>Mon — Sat: 11:00 AM — 10:00 PM</p>
              <p>Sunday: 12:00 PM — 8:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/40">
            &copy; {new Date().getFullYear()} A Lo Cubano. All rights reserved.
          </p>
          <p className="text-xs text-foreground/40">
            Powered by{" "}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium text-foreground/60"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

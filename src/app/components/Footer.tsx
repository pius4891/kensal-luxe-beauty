import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--blush-pink)] to-[var(--gold)] rounded-full" />
              <span className="text-xl tracking-tight">KENSAL Luxe Beauty</span>
            </div>
            <p className="text-muted-foreground">
              Elevating beauty through expert care and premium service.
            </p>
          </div>

          <div>
            <h3 className="mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/services" className="block text-muted-foreground hover:text-[var(--gold)] transition-colors">
                Services
              </Link>
              <Link to="/gallery" className="block text-muted-foreground hover:text-[var(--gold)] transition-colors">
                Gallery
              </Link>
              <Link to="/about" className="block text-muted-foreground hover:text-[var(--gold)] transition-colors">
                About Us
              </Link>
              <Link to="/contact" className="block text-muted-foreground hover:text-[var(--gold)] transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-muted-foreground">
                <Phone className="w-4 h-4 mt-1 text-[var(--gold)]" />
                <span>+254-114-230-433</span>
              </div>
              <div className="flex items-start gap-3 text-muted-foreground">
                <Mail className="w-4 h-4 mt-1 text-[var(--gold)]" />
                <span>hello@kensalluxebeauty.com</span>
              </div>
              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4 mt-1 text-[var(--gold)]" />
                <span>Kasarani Mwiki Kensal Beauty shop</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[var(--nude)] flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[var(--nude)] flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-muted-foreground">
          © {new Date().getFullYear()}KENSAL Luxe Beauty. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

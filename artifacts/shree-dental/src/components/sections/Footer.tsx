import { Smile, MapPin, Phone, Clock } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";

const services = [
  "General Checkup", "Teeth Cleaning", "Root Canal", "Tooth Extraction",
  "Teeth Whitening", "Cosmetic Dentistry", "Dental Crowns", "Pediatric Dentistry",
];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Book Appointment", href: "#appointment" },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-primary/20 p-2.5 rounded-xl">
                <Smile className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">SHREE DENTAL</p>
                <p className="text-primary text-xs font-medium tracking-widest">CLINIC</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              "Creating Healthy Smiles with Gentle Care." Dedicated to providing exceptional dental care for you and your family in Cuddalore.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/30 flex items-center justify-center transition-colors"
                aria-label="Facebook"
                data-testid="social-facebook"
              >
                <FaFacebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/30 flex items-center justify-center transition-colors"
                aria-label="Instagram"
                data-testid="social-instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/30 flex items-center justify-center transition-colors"
                aria-label="Twitter"
                data-testid="social-twitter"
              >
                <FaTwitter className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919786092929"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366]/40 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
                data-testid="social-whatsapp"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-5 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-primary text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-primary transition-colors flex-shrink-0" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-base mb-5 text-white">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-primary text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-primary transition-colors flex-shrink-0" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-base mb-5 text-white">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-slate-400 text-sm leading-relaxed">
                  Meenakshi Complex, No. 20A,<br />
                  Nethaji Road, Allpettai,<br />
                  Cuddalore, Tamil Nadu 607001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="tel:+919786092929" className="text-slate-400 hover:text-primary text-sm transition-colors">
                  +91 97860 92929
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                <p className="text-slate-400 text-sm">9:30 AM – 9:00 PM (Daily)</p>
              </div>
              <a
                href="https://maps.google.com/?q=Meenakshi+Complex+Nethaji+Road+Cuddalore"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:underline mt-2"
                data-testid="link-googlemaps"
              >
                <MapPin className="w-3.5 h-3.5" />
                View on Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            © 2025 Shree Dental Clinic. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs text-center">
            Meenakshi Complex, No. 20A, Nethaji Road, Allpettai, Manjakuppam, Cuddalore, Tamil Nadu 607001
          </p>
        </div>
      </div>
    </footer>
  );
}

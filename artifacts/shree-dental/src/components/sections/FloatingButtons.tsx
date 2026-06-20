import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Phone Button */}
      <a
        href="tel:+919786092929"
        className="group relative w-14 h-14 bg-gradient-to-br from-primary to-secondary text-white rounded-full flex items-center justify-center shadow-xl shadow-primary/30 hover:scale-110 transition-transform duration-200"
        aria-label="Call now"
        data-testid="floating-call"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          Call Now
        </span>
        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919786092929"
        target="_blank"
        rel="noreferrer"
        className="group relative w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl shadow-[#25D366]/30 hover:scale-110 transition-transform duration-200"
        aria-label="WhatsApp"
        data-testid="floating-whatsapp"
      >
        <FaWhatsapp className="w-7 h-7" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          WhatsApp Us
        </span>
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping" style={{ animationDelay: "0.5s" }} />
      </a>
    </div>
  );
}

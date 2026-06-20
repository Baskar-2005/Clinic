import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, CalendarDays } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary/80" />
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-white/10 rounded-full blur-[80px]" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] bg-white/10 rounded-full blur-[60px]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Start Your Journey to a Healthier Smile
          </h2>
          <p className="text-lg md:text-xl text-white/85 mb-12 leading-relaxed">
            Book your appointment today and experience comfortable, professional dental care that puts your wellbeing first.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 rounded-full px-10 h-14 text-base font-semibold shadow-xl w-full sm:w-auto"
              asChild
              data-testid="cta-book-appointment"
            >
              <a href="#appointment">
                <CalendarDays className="w-5 h-5 mr-2" />
                Book Appointment
              </a>
            </Button>
            <Button
              size="lg"
              className="bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 rounded-full px-10 h-14 text-base font-semibold backdrop-blur-sm w-full sm:w-auto"
              asChild
              data-testid="cta-call"
            >
              <a href="tel:+919786092929">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </a>
            </Button>
            <Button
              size="lg"
              className="bg-[#25D366] hover:bg-[#25D366]/80 text-white rounded-full px-10 h-14 text-base font-semibold shadow-xl border-0 w-full sm:w-auto"
              asChild
              data-testid="cta-whatsapp"
            >
              <a href="https://wa.me/919786092929" target="_blank" rel="noreferrer">
                <FaWhatsapp className="w-5 h-5 mr-2" />
                WhatsApp
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaWhatsapp } from "react-icons/fa";

export function Location() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
            Find Us
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Visit Our Clinic
          </h2>
          <p className="text-lg text-slate-600">
            Conveniently located in the heart of Cuddalore, we're easy to find and easy to reach.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Clinic Address</p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Meenakshi Complex, No. 20A,<br />
                    Nethaji Road, Allpettai,<br />
                    Manjakuppam, Cuddalore,<br />
                    Tamil Nadu 607001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Phone Number</p>
                  <a href="tel:+919786092929" className="text-primary font-semibold hover:underline">
                    +91 97860 92929
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Working Hours</p>
                  <p className="text-slate-600 text-sm">Monday – Sunday</p>
                  <p className="text-primary font-semibold">9:30 AM – 9:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-primary to-secondary text-white border-0 rounded-2xl h-13 shadow-lg shadow-primary/20"
                asChild
                data-testid="button-call"
              >
                <a href="tel:+919786092929">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full border-2 border-slate-200 rounded-2xl h-13 hover:bg-slate-50"
                asChild
                data-testid="button-directions"
              >
                <a
                  href="https://maps.google.com/?q=Meenakshi+Complex+20A+Nethaji+Road+Cuddalore"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Navigation className="w-5 h-5 mr-2" />
                  Get Directions
                </a>
              </Button>
              <Button
                size="lg"
                className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-2xl h-13 shadow-lg shadow-[#25D366]/20"
                asChild
                data-testid="button-whatsapp"
              >
                <a href="https://wa.me/919786092929" target="_blank" rel="noreferrer">
                  <FaWhatsapp className="w-5 h-5 mr-2" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 rounded-3xl overflow-hidden shadow-xl border border-slate-100"
            style={{ height: 480 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.8!2d79.7676!3d11.7521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a54e40b999c58b3%3A0x1ed2d5b0f5ddca1!2sCuddalore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1687000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shree Dental Clinic Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

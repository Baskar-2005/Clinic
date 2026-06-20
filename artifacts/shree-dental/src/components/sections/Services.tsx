import { motion } from "framer-motion";
import { 
  Stethoscope, Smile, ShieldPlus, Syringe, Activity, Sparkles, 
  Baby, HeartPulse, ShieldCheck, Asterisk, Zap, Crosshair 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Services() {
  const services = [
    { icon: Stethoscope, name: "General Dental Checkup", desc: "Comprehensive evaluation of your oral health to detect issues early." },
    { icon: Sparkles, name: "Teeth Cleaning", desc: "Professional scaling and polishing for a brighter, healthier smile." },
    { icon: ShieldPlus, name: "Dental Fillings", desc: "Tooth-colored restorations to repair cavities seamlessly." },
    { icon: Activity, name: "Root Canal Treatment", desc: "Painless procedure to save infected or damaged teeth." },
    { icon: Syringe, name: "Tooth Extraction", desc: "Safe and comfortable removal of problematic teeth when necessary." },
    { icon: ShieldCheck, name: "Dental Crowns", desc: "Custom-made caps to restore the shape and strength of damaged teeth." },
    { icon: HeartPulse, name: "Dental Bridges", desc: "Fixed replacements to bridge the gap created by missing teeth." },
    { icon: Smile, name: "Cosmetic Dentistry", desc: "Enhance your smile aesthetics with personalized treatments." },
    { icon: Zap, name: "Teeth Whitening", desc: "Professional bleaching for a noticeably whiter and brighter smile." },
    { icon: Asterisk, name: "Smile Makeover", desc: "Comprehensive treatment plan for a complete smile transformation." },
    { icon: Baby, name: "Pediatric Dentistry", desc: "Gentle and friendly dental care specialized for children." },
    { icon: Crosshair, name: "Preventive Care", desc: "Proactive treatments and education to maintain long-term oral health." },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm mb-6">
            Our Services
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Comprehensive Dental Care
          </h2>
          <p className="text-lg text-slate-600">
            We offer a wide range of dental services using advanced technology and gentle techniques to ensure your smile stays healthy and beautiful.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Card className="group hover:-translate-y-2 transition-all duration-300 border-none shadow-md hover:shadow-xl bg-white/80 backdrop-blur-sm h-full cursor-pointer">
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {service.desc}
                  </p>
                  <span className="text-primary font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <span className="text-lg">→</span>
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

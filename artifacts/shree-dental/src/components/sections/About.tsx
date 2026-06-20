import { motion } from "framer-motion";
import clinicImg from "@/assets/images/clinic-interior.png";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const highlights = [
    "Personalized Treatment",
    "Modern Equipment",
    "Gentle Care",
    "Family Dentistry",
    "Affordable Pricing",
    "Preventive Dental Care"
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img
                src={clinicImg}
                alt="Shree Dental Clinic Interior"
                className="w-full h-auto aspect-square md:aspect-[4/3] object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-2/3 h-2/3 bg-slate-100 rounded-3xl z-0" />
            <div className="absolute -top-8 -left-8 w-1/2 h-1/2 bg-primary/10 rounded-full blur-[60px] z-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              About Our Clinic
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Welcome to Shree Dental Clinic
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              At Shree Dental Clinic, we believe that a healthy smile is the foundation of overall well-being. Our modern, state-of-the-art facility in Cuddalore is designed to provide you with the most comfortable, stress-free dental experience possible. Led by experienced professionals, we are dedicated to delivering premium oral care for your entire family.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-accent/20 p-1 rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

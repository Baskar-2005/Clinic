import { motion } from "framer-motion";
import { UserCheck, Cpu, Smile, BadgeDollarSign, ShieldCheck, Heart, Calendar, Award } from "lucide-react";

const reasons = [
  { icon: UserCheck, title: "Experienced Dentist", desc: "Years of hands-on expertise in advanced and preventive dentistry." },
  { icon: Cpu, title: "Advanced Technology", desc: "State-of-the-art equipment for precise and comfortable treatments." },
  { icon: Smile, title: "Comfortable Environment", desc: "Designed to ease anxiety and make every visit stress-free." },
  { icon: BadgeDollarSign, title: "Affordable Care", desc: "Premium quality dental care at transparent, fair pricing." },
  { icon: ShieldCheck, title: "Hygienic Clinic", desc: "Rigorous sterilization protocols ensuring the highest cleanliness standards." },
  { icon: Heart, title: "Patient-Friendly Approach", desc: "Compassionate care where every patient is treated like family." },
  { icon: Calendar, title: "Flexible Appointments", desc: "Extended hours from 9:30 AM to 9:00 PM, seven days a week." },
  { icon: Award, title: "Quality Treatment", desc: "Consistently high patient satisfaction with proven treatment outcomes." },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
            Why Choose Us
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            The Shree Dental Difference
          </h2>
          <p className="text-lg text-slate-600">
            We go beyond treatment — we build lasting relationships built on trust, transparency, and genuine care for your long-term oral health.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group p-6 rounded-2xl border border-slate-100 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 bg-white"
              data-testid={`why-card-${i}`}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/15 to-secondary/15 flex items-center justify-center mb-5 group-hover:from-primary/25 group-hover:to-secondary/25 transition-all duration-300">
                <reason.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">{reason.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

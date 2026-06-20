import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Do I need an appointment?",
    a: "While walk-ins are welcome, we strongly recommend booking in advance to minimize wait times and ensure we can dedicate the right time and attention to your treatment.",
  },
  {
    q: "What treatments do you provide?",
    a: "We offer a comprehensive range of dental services including general checkups, teeth cleaning, dental fillings, root canal treatment, extractions, crowns, bridges, cosmetic dentistry, teeth whitening, smile makeovers, pediatric dentistry, and preventive care.",
  },
  {
    q: "How often should I get a dental checkup?",
    a: "We recommend a routine dental checkup every 6 months to detect any issues early, maintain good oral hygiene, and prevent more complex treatments later on.",
  },
  {
    q: "Do you provide teeth whitening?",
    a: "Yes! We offer professional teeth whitening treatments that are safe, effective, and significantly more powerful than over-the-counter products. Results are visible in a single session.",
  },
  {
    q: "Is root canal treatment available?",
    a: "Absolutely. Our experienced dentist performs painless root canal treatments using modern rotary techniques and local anesthesia, ensuring maximum comfort throughout the procedure.",
  },
  {
    q: "What are your clinic timings?",
    a: "Shree Dental Clinic is open every day from 9:30 AM to 9:00 PM, including weekends and public holidays, making it easy for working professionals and families to find a suitable time.",
  },
];

export function FAQ() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              FAQ
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-slate-600">
              Everything you need to know before your first visit. Can't find your answer? Call us directly.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm px-6 data-[state=open]:shadow-md data-[state=open]:border-primary/20 transition-all duration-200"
                  data-testid={`faq-item-${i}`}
                >
                  <AccordionTrigger className="text-left font-semibold text-slate-900 hover:text-primary hover:no-underline py-5 text-sm md:text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed pb-5 text-sm md:text-base">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

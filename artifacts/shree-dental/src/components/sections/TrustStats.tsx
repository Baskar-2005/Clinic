import { motion } from "framer-motion";

export function TrustStats() {
  const stats = [
    { value: "500+", label: "Happy Smiles" },
    { value: "4.9★", label: "Patient Rating" },
    { value: "10+", label: "Dental Services" },
    { value: "100%", label: "Patient Care Focus" },
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-primary to-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center text-white"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm md:text-base font-medium text-white/90">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

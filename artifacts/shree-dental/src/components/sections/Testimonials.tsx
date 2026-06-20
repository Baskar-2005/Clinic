import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Priya S.",
    location: "Cuddalore",
    text: "Very kind doctor and thanks for the good experience. I was nervous before my visit but the team made me feel completely at ease.",
    rating: 5,
    initials: "PS",
    color: "from-primary to-secondary",
  },
  {
    name: "Ramesh K.",
    location: "Manjakuppam",
    text: "Good service and good treatment. The clinic is very clean and modern. The doctor explained everything clearly and made sure I was comfortable throughout.",
    rating: 5,
    initials: "RK",
    color: "from-secondary to-accent",
  },
  {
    name: "Anitha M.",
    location: "Allpettai",
    text: "Highly recommended for quality dental care. My children also love coming here — the staff is incredibly patient and gentle with kids. Best dental clinic in Cuddalore!",
    rating: 5,
    initials: "AM",
    color: "from-accent to-primary",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-slate-50 via-white to-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-sky-700 font-semibold text-sm mb-6">
            Patient Reviews
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            What Our Patients Say
          </h2>
          <p className="text-lg text-slate-600">
            Rated 4.9/5 by patients who trust us with their smiles. Here are some of their stories.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-white shadow-xl shadow-slate-100 hover:-translate-y-1 transition-transform duration-300"
              data-testid={`testimonial-card-${i}`}
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-8 text-sm md:text-base">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {review.initials}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{review.name}</p>
                  <p className="text-sm text-slate-500">{review.location}</p>
                </div>
              </div>
              <div className="absolute top-6 right-8 text-5xl font-serif text-primary/10 leading-none select-none">"</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white px-6 py-4 rounded-2xl shadow-md border border-slate-100">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-bold text-slate-900 text-lg">4.9</span>
            <span className="text-slate-500 text-sm">·  18+ Google Reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

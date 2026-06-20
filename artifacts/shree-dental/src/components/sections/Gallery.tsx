import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X, ZoomIn } from "lucide-react";
import g1 from "@/assets/images/gallery-1.png";
import g2 from "@/assets/images/gallery-2.png";
import g3 from "@/assets/images/gallery-3.png";
import g4 from "@/assets/images/gallery-4.png";
import g5 from "@/assets/images/gallery-5.png";
import g6 from "@/assets/images/gallery-6.png";

const images = [
  { src: g1, label: "Smile Correction" },
  { src: g2, label: "Teeth Whitening" },
  { src: g3, label: "Dental Restoration" },
  { src: g4, label: "Cosmetic Treatment" },
  { src: g5, label: "Smile Makeover" },
  { src: g6, label: "Teeth Whitening" },
];

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-emerald-700 font-semibold text-sm mb-6">
            Before & After
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Smile Transformations
          </h2>
          <p className="text-lg text-slate-600">
            Real results from real patients. See how our treatments have transformed smiles and boosted confidence.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-square shadow-md"
              onClick={() => setSelected(i)}
              data-testid={`gallery-item-${i}`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                <span className="text-white font-semibold text-sm">{img.label}</span>
                <ZoomIn className="w-6 h-6 text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={selected !== null} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-2xl p-2 bg-white rounded-3xl border-none shadow-2xl">
          <button
            onClick={() => setSelected(null)}
            className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-slate-100 transition-colors"
            data-testid="gallery-close"
          >
            <X className="w-4 h-4 text-slate-700" />
          </button>
          {selected !== null && (
            <div>
              <img
                src={images[selected].src}
                alt={images[selected].label}
                className="w-full rounded-2xl object-cover max-h-[70vh]"
              />
              <p className="text-center font-semibold text-slate-800 py-3">{images[selected].label}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

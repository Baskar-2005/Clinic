import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/images/hero.png";
import { Star, CheckCircle2, Phone, MessageSquare } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-24 pb-16 overflow-hidden bg-slate-50"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent z-0" />
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] z-0" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[80px] z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white shadow-sm border border-slate-100 text-xs font-medium text-slate-700">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                4.9 Rating
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white shadow-sm border border-slate-100 text-xs font-medium text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                18+ Happy Reviews
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white shadow-sm border border-slate-100 text-xs font-medium text-slate-700">
                Modern Dental Care
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.15] mb-6">
              Your Smile Deserves <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                the Best Care
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
              Advanced dental treatments, gentle care, and healthy smiles for the entire family. Experience premium dentistry in Cuddalore.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white border-0 shadow-lg shadow-primary/25 rounded-full px-8 h-14 text-base"
                asChild
              >
                <a href="#appointment">Book Appointment</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 h-14 text-base border-2 hover:bg-slate-50"
                asChild
              >
                <a href="tel:+919786092929">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
              </Button>
              <Button
                size="lg"
                className="bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-full px-8 h-14 text-base shadow-lg shadow-[#25D366]/20"
                asChild
              >
                <a href="https://wa.me/919786092929" target="_blank" rel="noreferrer">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
              <img
                src={heroImg}
                alt="Friendly dentist treating a patient"
                className="w-full h-auto object-cover aspect-[4/3] lg:aspect-square"
              />
            </div>

            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 md:bottom-10 md:-left-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white"
            >
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Experienced</p>
                  <p className="text-xs text-slate-500">Dental Care</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 md:top-10 md:-right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white"
            >
              <div className="flex items-center gap-3">
                <div className="bg-secondary/10 p-2 rounded-full">
                  <Star className="w-6 h-6 text-secondary fill-secondary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Modern</p>
                  <p className="text-xs text-slate-500">Equipment</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

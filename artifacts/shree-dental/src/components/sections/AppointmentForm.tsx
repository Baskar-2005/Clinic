import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { CalendarDays, Phone, User, Mail, MessageSquare, Send } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Enter a valid phone number").max(15),
  email: z.string().email("Enter a valid email address"),
  date: z.string().min(1, "Please select a preferred date"),
  treatment: z.string().min(1, "Please select a treatment"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const treatments = [
  "General Dental Checkup",
  "Teeth Cleaning",
  "Dental Fillings",
  "Root Canal Treatment",
  "Tooth Extraction",
  "Dental Crowns",
  "Dental Bridges",
  "Cosmetic Dentistry",
  "Teeth Whitening",
  "Smile Makeover",
  "Pediatric Dentistry",
  "Preventive Dental Care",
  "Other",
];

export function AppointmentForm() {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", email: "", date: "", treatment: "", message: "" },
  });

  function onSubmit(_values: FormValues) {
    toast({
      title: "Appointment Request Sent!",
      description: "Thank you! We will call you shortly to confirm your appointment.",
    });
    form.reset();
  }

  return (
    <section id="appointment" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              Book Appointment
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Schedule Your Visit Today
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Take the first step towards a healthier smile. Fill out the form and our team will confirm your appointment within 24 hours.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Call Us Directly</p>
                  <a href="tel:+919786092929" className="text-primary font-medium hover:underline">+91 97860 92929</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <CalendarDays className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Working Hours</p>
                  <p className="text-slate-600">9:30 AM – 9:00 PM, Every Day</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-slate-100 shadow-2xl shadow-slate-100"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700 font-medium">Patient Name</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input {...field} placeholder="Your full name" className="pl-10 rounded-xl border-slate-200 h-12" data-testid="input-name" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700 font-medium">Phone Number</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input {...field} placeholder="+91 00000 00000" className="pl-10 rounded-xl border-slate-200 h-12" data-testid="input-phone" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Email Address</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <Input {...field} type="email" placeholder="your@email.com" className="pl-10 rounded-xl border-slate-200 h-12" data-testid="input-email" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700 font-medium">Preferred Date</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input {...field} type="date" className="pl-10 rounded-xl border-slate-200 h-12" data-testid="input-date" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="treatment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700 font-medium">Treatment Needed</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-xl border-slate-200 h-12" data-testid="select-treatment">
                              <SelectValue placeholder="Select treatment" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {treatments.map((t) => (
                              <SelectItem key={t} value={t}>{t}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Message (Optional)</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                          <Textarea {...field} placeholder="Any specific concerns or questions..." className="pl-10 rounded-xl border-slate-200 min-h-[100px] resize-none" data-testid="input-message" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white border-0 shadow-lg shadow-primary/25 rounded-xl h-13 text-base font-semibold"
                  data-testid="button-submit"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Appointment Request
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

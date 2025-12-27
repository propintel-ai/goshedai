import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechVentures",
    content: "Goshed.ai transformed how we approach IT security. We went from reactive to proactive in just weeks.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder, GrowthLabs",
    content: "The automation features alone saved us over 40 hours per month. It's a game-changer for our team.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Operations Director, InnovateCo",
    content: "Finally, a solution that handles everything. Security, IT, automation—all in one platform. Highly recommend.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#020817] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block text-[10px] font-bold text-emerald-400 mb-4 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 uppercase tracking-[0.2em]">Testimonials</div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">
            What Our Clients Say
          </h2>
          <p className="text-sm text-white/40 font-medium tracking-wide">
            Helping large brands grow, scale and automate smarter every day.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="p-8 bg-[#0a0a0a]/50 border border-white/5 rounded-2xl backdrop-blur-sm relative group hover:border-emerald-500/20 transition-all">
                <div className="flex gap-1.5 mb-6">
                  <span className="text-sm font-bold text-white mr-1">5.0</span>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                  ))}
                </div>
                <h4 className="text-lg font-bold text-white mb-4">"{testimonial.content.split('.')[0]}."</h4>
                <p className="text-sm text-white/50 mb-8 leading-relaxed">
                  {testimonial.content}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20" />
                  <div>
                    <p className="text-sm font-bold text-white">{testimonial.name}</p>
                    <p className="text-[10px] font-bold text-emerald-400/60 uppercase tracking-widest">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

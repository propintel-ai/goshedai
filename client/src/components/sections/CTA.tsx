import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 bg-[#05d681] relative overflow-hidden rounded-[3rem] mx-4 md:mx-10 my-16">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <div className="inline-block text-[10px] font-black text-black/40 mb-4 px-3 py-1 rounded-full border border-black/10 bg-black/5 uppercase tracking-[0.2em]">Our Services</div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-black leading-tight mb-8">
              Why do brands need a digital agency?
            </h2>
            
            <div className="space-y-4 mb-8">
              {[
                "Unlocking digital growth via data-driven programs",
                "Big results often depend on a commitment to core workflow",
                "Experts available for advice, strategy and agility",
                "How heavy investment drives tech growth and brand strategy"
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-black/5 border border-black/10 rounded-xl group cursor-pointer hover:bg-black/10 transition-all">
                  <span className="text-sm font-bold text-black/80">{item}</span>
                  <span className="text-black/40 group-hover:text-black transition-colors">→</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <Button size="lg" className="bg-black text-white hover:bg-black/90 font-bold px-8 rounded-xl">
                See More Effort
              </Button>
              <Button size="lg" variant="outline" className="border-black/20 text-black hover:bg-black/5 font-bold px-8 rounded-xl">
                Strategic Information
              </Button>
            </div>
          </div>

          <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl bg-black">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent" />
            <div className="h-full w-full flex items-center justify-center text-white/10">
              <TrendingUp size={200} strokeWidth={1} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Target, Users, Zap, Shield, Heart } from "lucide-react";

const values = [
  { icon: Target, title: "Precision Driven", text: "Every automation we build is measured by ROI and business impact." },
  { icon: Shield, title: "Security First", text: "We believe a faster business must be a safer business first." },
  { icon: Zap, title: "Speed to Value", text: "Zero-friction onboarding and immediate efficiency gains." },
  { icon: Heart, title: "Partner Mindset", text: "We're not just a vendor; we're your virtual IT department." }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 relative">
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-50" />
      <Navbar />
      
      <main className="relative z-10 pt-32 pb-20">
        <section className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center mb-24"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 text-white leading-tight">
              We Build <span className="text-primary text-glow-emerald">Smarter Businesses.</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
              Goshed.ai was born to solve a simple problem: small businesses deserve enterprise-grade IT, security, and automation without the enterprise-grade complexity or cost.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-20 items-center max-w-6xl mx-auto mb-32">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-3xl font-display font-bold text-white">Our Mission</h2>
                <p className="text-white/60 text-lg leading-relaxed">
                  To empower the mid-market with the efficiency, security, and intelligence of a Fortune 500 company through one seamless partnership.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-[#0a0a0a] border border-white/5 rounded-2xl">
                  <div className="text-4xl font-black text-emerald-400 mb-1">150+</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Happy Clients</div>
                </div>
                <div className="p-6 bg-[#0a0a0a] border border-white/5 rounded-2xl">
                  <div className="text-4xl font-black text-emerald-400 mb-1">2,800+</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Threats Blocked</div>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent" />
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale contrast-125 opacity-40" />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-32">
            {values.map((val, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 bg-white/5 border border-white/5 rounded-[2rem] hover:border-primary/30 transition-all hover:-translate-y-2"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <val.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{val.title}</h4>
                <p className="text-sm text-white/50 leading-relaxed">{val.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center p-16 bg-[#0a0a0a] border border-white/5 rounded-[3rem] max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-display font-bold text-white mb-6">Want to Join the Future?</h2>
            <p className="text-white/50 mb-10 max-w-xl mx-auto">
              We're always looking for innovative partners and team members. Let's build something smarter together.
            </p>
            <Button size="lg" className="bg-primary text-black font-black h-14 px-10 rounded-xl shadow-[0_0_20px_rgba(80,200,120,0.3)]">
              Contact Our Team
            </Button>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Phone, Mail, TrendingUp, Zap, Clock, ShieldCheck } from "lucide-react";
import personImg from "@assets/generated_images/smiling_professional_woman_on_transparent_background.png";

const features = [
  "Flat monthly pricing - no surprises",
  "Dedicated account manager",
  "24/7 monitoring and support"
];

const stats = [
  { label: "Satisfied Clients", value: "150+", color: "emerald" },
  { label: "Systems Secured", value: "1000+", color: "emerald" }
];

export function Partnership() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#020817]">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-bold text-emerald-400 mb-4 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 uppercase tracking-widest"
          >
            Our Promise
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-8"
          >
            A Single Partnership To Unlock <br />
            <span className="text-emerald-400 text-glow-emerald">Growth With Less Effort.</span>
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-black font-black px-8 h-12 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all hover:scale-105">
              See What We Do
            </Button>
          </motion.div>
        </div>

        <div className="relative max-w-6xl mx-auto mt-20">
          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="space-y-8 order-2 lg:order-1">
              <div className="flex flex-wrap gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-950/30 border border-emerald-500/20 rounded-full"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-emerald-500" strokeWidth={3} />
                    </div>
                    <span className="text-sm font-bold text-white/90 whitespace-nowrap">{stat.label}: <span className="text-emerald-400">{stat.value}</span></span>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-4">
                <p className="text-lg text-white/70 leading-relaxed max-w-lg">
                  No more juggling vendors. One monthly subscription covers AI automation, IT support, security, and web solutions. Simple. Predictable. Powerful.
                </p>
                <div className="space-y-3 pt-2">
                  {features.map((feature, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm font-medium text-white/80">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4 pt-4 sm:flex-row">
                <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold h-14 px-8 rounded-xl flex-1 sm:flex-none">
                  Schedule Free Consultation
                </Button>
                <Button size="lg" variant="outline" className="border-white/10 text-white hover:bg-white/5 h-14 px-8 rounded-xl flex-1 sm:flex-none">
                  View Pricing
                </Button>
              </div>

              {/* Contact Info */}
              <div className="flex flex-col gap-4 pt-8 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">24/7 Support</p>
                    <p className="text-lg font-bold text-white">(888) 555-SHED</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Let's Talk</p>
                    <p className="text-lg font-bold text-white">hello@goshed.ai</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Area */}
            <div className="relative order-1 lg:order-2 h-[550px] lg:h-[650px] flex items-center justify-center">
              {/* Background-free Person Image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative z-10 w-full max-w-md h-full flex items-end justify-center pointer-events-none"
              >
                <img 
                  src={personImg} 
                  alt="Partnership" 
                  className="w-full h-auto max-h-full object-contain filter drop-shadow-[0_20px_50px_rgba(16,185,129,0.2)]" 
                />
              </motion.div>

              {/* Floating 3D Insight Cards */}
              
              {/* Card 1: Enterprise Security */}
              <motion.div
                initial={{ opacity: 0, x: -50, y: -20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                className="absolute top-10 -left-4 lg:-left-16 z-20 p-5 bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl max-w-[200px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Secured</span>
                </div>
                <p className="text-xs text-white/60 font-medium leading-tight">All systems protected 24/7 with enterprise-grade encryption.</p>
              </motion.div>

              {/* Card 2: AI Automation (NEW) */}
              <motion.div
                initial={{ opacity: 0, x: 50, y: -80 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                className="absolute top-0 -right-4 lg:-right-10 z-20 p-5 bg-emerald-500 rounded-3xl shadow-[0_20px_40px_rgba(16,185,129,0.4)] max-w-[180px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-black" fill="currentColor" />
                  <span className="text-[10px] font-bold text-black uppercase tracking-widest">Automation</span>
                </div>
                <p className="text-xs text-black/80 font-black leading-tight">Saving 45+ hours per month through custom AI workflows.</p>
              </motion.div>

              {/* Card 3: Response Time (NEW) */}
              <motion.div
                initial={{ opacity: 0, x: 80, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, type: "spring", stiffness: 100 }}
                className="absolute top-1/2 -right-8 lg:-right-20 z-20 p-4 bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl w-[200px]"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Response</span>
                  </div>
                  <span className="text-[9px] font-black text-emerald-400 uppercase">Live</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white tracking-tighter">12</span>
                  <span className="text-xs font-bold text-white/40 uppercase">min</span>
                </div>
                <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '85%' }}
                    transition={{ duration: 1.5, delay: 1 }}
                    className="h-full bg-blue-500" 
                  />
                </div>
              </motion.div>

              {/* Card 4: Campaign Performance */}
              <motion.div
                initial={{ opacity: 0, x: -80, y: 80 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                className="absolute bottom-10 -left-6 lg:-left-24 z-30 p-6 bg-black/95 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl w-[260px]"
              >
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] font-bold text-white/90 uppercase tracking-widest">Performance</p>
                  <div className="flex gap-1.5">
                    {[1,2,3].map(i => <div key={i} className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" style={{ animationDelay: `${i*0.2}s` }} />)}
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-baseline gap-2">
                    <p className="text-4xl font-black text-white tracking-tighter">92.4%</p>
                    <span className="text-emerald-400 text-xs">📈</span>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {[
                    { label: 'Cloud', val: '85%' },
                    { label: 'Sec', val: '95%' },
                    { label: 'Auto', val: '70%' }
                  ].map((bar, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-[8px] text-white/30 font-bold w-8 uppercase">{bar.label}</span>
                      <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: bar.val }}
                          transition={{ duration: 1, delay: 0.9 + i * 0.1 }}
                          className="h-full bg-emerald-500 rounded-full" 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Card 5: Jobs Completed Pill */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-0 right-0 lg:right-4 z-30 flex items-center gap-3 px-5 py-3 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-sm font-bold text-white whitespace-nowrap">150+ Happy Clients</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

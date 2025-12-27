import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Phone, Mail, TrendingUp } from "lucide-react";
import personImg from "@assets/generated_images/smiling_professional_person_for_technology_company_portrait.png";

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
            <div className="relative order-1 lg:order-2 h-[500px] lg:h-[600px] flex items-center justify-center">
              {/* Overlapping Floating Cards */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10 w-full max-w-md aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 bg-emerald-950/20"
              >
                <img src={personImg} alt="Partnership" className="w-full h-full object-cover grayscale-[0.2] contrast-[1.1]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </motion.div>

              {/* Enterprise Security Card */}
              <motion.div
                initial={{ opacity: 0, x: -50, y: -20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute top-10 -left-4 lg:-left-20 z-20 p-5 bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl max-w-[240px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Enterprise Security</span>
                </div>
                <p className="text-xs text-white/60 font-medium">All systems monitored and protected 24/7</p>
              </motion.div>

              {/* Campaign Performance Card */}
              <motion.div
                initial={{ opacity: 0, x: -80, y: 80 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-10 -left-6 lg:-left-32 z-30 p-6 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl w-[280px]"
              >
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-bold text-white/90 uppercase tracking-widest">Campaign Performance</p>
                  <div className="flex gap-1">
                    <div className="w-1 h-1 bg-white/20 rounded-full" />
                    <div className="w-1 h-1 bg-white/20 rounded-full" />
                    <div className="w-1 h-1 bg-white/20 rounded-full" />
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-baseline gap-2">
                    <p className="text-4xl font-black text-white tracking-tighter">92.4%</p>
                    <span className="text-emerald-400 text-xs">📈</span>
                  </div>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider mt-1">engagement growth this week</p>
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'IG', val: '45%' },
                    { label: 'TikTok', val: '85%' },
                    { label: 'Ads', val: '65%' },
                    { label: 'FB', val: '35%' }
                  ].map((bar, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-[8px] text-white/30 font-bold w-8 uppercase">{bar.label}</span>
                      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: bar.val }}
                          transition={{ duration: 1, delay: 0.8 + i * 0.1 }}
                          className="h-full bg-emerald-500 rounded-full" 
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-[7px] text-white/20 font-black uppercase tracking-[0.2em]">
                  <span>Sat</span><span>Sat</span><span>Sat</span><span>Sat</span><span>Sat</span>
                </div>
              </motion.div>

              {/* Professional Tone Card */}
              <motion.div
                initial={{ opacity: 0, x: 50, y: -40 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute top-20 -right-4 lg:-right-24 z-20 p-6 bg-emerald-400 rounded-[2.5rem] shadow-2xl w-[260px]"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-black rounded-full" />
                  <span className="text-[10px] font-bold text-black uppercase tracking-widest">Professional tone</span>
                </div>
                <div className="flex gap-2 mb-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-white/40 border border-white/20 flex items-center justify-center overflow-hidden">
                      <div className="w-5 h-5 bg-black/10 rounded-full" />
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-black/60 font-bold leading-relaxed">
                  We take pride in delivering unmatched digital marketing expertise.
                </p>
              </motion.div>

              {/* Jobs Completed Pill */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-20 -right-6 lg:-right-16 z-30 flex items-center gap-3 px-5 py-3 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-sm font-bold text-white whitespace-nowrap">99+ Jobs Completed</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { CheckCircle2, Zap, Shield, Laptop, MonitorSmartphone, ArrowUpRight } from "lucide-react";

import itIcon from "@assets/generated_images/3d_icon_for_it_support.png";

const services = [
  {
    title: "Business Process Automation",
    badge: "Automation",
    badgeIcon: Zap,
    features: ["Save time and money by automating repetitive workflows and tasks.", "AI-powered workflow automation", "Custom integrations & APIs"],
    visual: (
      <div className="relative w-full h-full flex flex-col justify-center px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="text-4xl font-bold text-white tracking-tight">10%</div>
          <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-bold uppercase tracking-wider">
            <ArrowUpRight size={14} strokeWidth={3} />
            Increased vs Last week
          </div>
        </div>
        
        <div className="flex items-center gap-6 relative py-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping" />
            <div className="w-6 h-6 bg-emerald-500 rounded-lg rotate-45" />
          </div>
          
          <div className="flex-1 h-[2px] bg-emerald-500/10 relative">
            <div className="absolute inset-0 bg-emerald-500/40" style={{ width: '60%' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-5 py-1.5 bg-[#0a0a0a] border border-white/10 rounded-full text-[10px] text-white/80 font-bold uppercase tracking-widest whitespace-nowrap">
              Boost Performance
            </div>
          </div>

          <div className="w-44 h-24 bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 flex flex-col justify-center items-center relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-500/5" />
            <svg className="w-full h-full" viewBox="0 0 100 50">
              <path d="M 10 45 A 40 40 0 0 1 90 45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" strokeLinecap="round" />
              <motion.path 
                d="M 10 45 A 40 40 0 0 1 90 45" 
                fill="none" 
                stroke="#10b981" 
                strokeWidth="8" 
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 0.75 }}
                transition={{ duration: 2, ease: "easeOut" }}
              />
              <text x="50" y="42" textAnchor="middle" fill="white" className="text-[14px] font-black tracking-tighter">75%</text>
            </svg>
          </div>
        </div>
        
        <div className="flex gap-12 text-[9px] font-bold text-white/30 uppercase tracking-[0.2em] mt-8">
          <div className="flex gap-3"><span>Profit :</span> <span className="text-white/60">Product S : $7,500</span></div>
          <div className="flex gap-3"><span>Product A : $4,700</span></div>
        </div>
      </div>
    )
  },
  {
    title: "Proactive IT Management",
    badge: "IT Support",
    badgeIcon: Laptop,
    features: ["Managed IT support & systems", "Virtual AI-driven IT department", "Proactive system management"],
    visual: (
      <div className="relative w-full h-full flex gap-4 p-4 overflow-hidden">
        <div className="w-[45%] flex flex-col gap-3">
          <div className="flex-1 rounded-2xl overflow-hidden relative group border border-white/10 bg-[#0a0a0a]">
            <img src={itIcon} alt="IT" className="w-full h-full object-cover opacity-80" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-black/80 backdrop-blur-xl rounded-lg border border-white/10">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-sm shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">Support</span>
            </div>
          </div>
        </div>
        <div className="w-[55%] grid grid-cols-2 gap-3">
          <div className="bg-emerald-500/90 rounded-xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest text-black">Uptime</div>
          <div className="bg-emerald-500/90 rounded-xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest text-black">Support</div>
          <div className="bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[10px] font-bold uppercase tracking-widest text-white/40">Active</div>
          <div className="bg-white rounded-xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest text-black">Monitor</div>
          <div className="col-span-2 bg-white rounded-2xl flex flex-col items-center justify-center p-6 shadow-2xl">
            <div className="text-4xl font-black text-black tracking-tighter leading-none mb-1">AI</div>
            <div className="text-[11px] font-black text-black uppercase tracking-widest">Driven Support</div>
            <div className="mt-2 text-[8px] text-black/40 font-bold uppercase tracking-widest">Always On</div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "Cybersecurity Hardening",
    badge: "Security",
    badgeIcon: Shield,
    features: ["Hardening & monitoring", "Comprehensive threat protection", "Real-time security insights"],
    visual: (
      <div className="relative w-full h-full flex flex-col justify-center px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="text-4xl font-bold text-white tracking-tight">100%</div>
          <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-bold uppercase tracking-wider">
            <Shield size={14} strokeWidth={3} />
            Protection Active
          </div>
        </div>
        
        <div className="flex items-center gap-6 relative py-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-pulse shadow-[0_0_20px_rgba(16,185,129,0.2)]" />
            <Shield className="w-6 h-6 text-emerald-500" strokeWidth={2.5} />
          </div>
          
          <div className="flex-1 h-[2px] bg-emerald-500/10 relative">
            <div className="absolute inset-0 bg-emerald-500/40" style={{ width: '100%' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-5 py-1.5 bg-[#0a0a0a] border border-white/10 rounded-full text-[10px] text-white/80 font-bold uppercase tracking-widest whitespace-nowrap">
              System Hardened
            </div>
          </div>

          <div className="w-44 h-24 bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 flex flex-col justify-center items-center relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-500/5" />
            <div className="text-center">
              <div className="text-[9px] text-white/30 mb-2 font-bold uppercase tracking-[0.2em]">Encryption</div>
              <div className="text-xl font-black text-white tracking-tighter">SECURE</div>
              <div className="mt-3 flex gap-1.5 justify-center">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex gap-12 text-[9px] font-bold text-white/30 uppercase tracking-[0.2em] mt-8">
          <div className="flex gap-3"><span>Status :</span> <span className="text-emerald-400 font-black">Threats Neutralized</span></div>
        </div>
      </div>
    )
  },
  {
    title: "Web & Internal Tools",
    badge: "Web Presence",
    badgeIcon: MonitorSmartphone,
    features: ["Web presence & online growth", "Custom internal business tools", "Modern digital solutions"],
    visual: (
      <div className="relative w-full h-full flex gap-4 p-4 overflow-hidden">
        <div className="w-[45%] flex flex-col gap-3">
          <div className="flex-1 rounded-2xl overflow-hidden relative group border border-white/10 bg-[#0a0a0a]">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 via-transparent to-transparent opacity-40" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-black/80 backdrop-blur-xl rounded-lg border border-white/10">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-sm shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">Web</span>
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <MonitorSmartphone size={80} strokeWidth={1} />
            </div>
          </div>
        </div>
        <div className="w-[55%] grid grid-cols-2 gap-3">
          <div className="bg-emerald-500/90 rounded-xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest text-black">Responsive</div>
          <div className="bg-emerald-500/90 rounded-xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest text-black">UX/UI</div>
          <div className="bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[10px] font-bold uppercase tracking-widest text-white/40">Tools</div>
          <div className="bg-white rounded-xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest text-black">Scalable</div>
          <div className="col-span-2 bg-white rounded-2xl flex flex-col items-center justify-center p-6 shadow-2xl">
            <div className="text-4xl font-black text-black tracking-tighter leading-none mb-1">Web</div>
            <div className="text-[11px] font-black text-black uppercase tracking-widest">Presence</div>
            <div className="mt-2 text-[8px] text-black/40 font-bold uppercase tracking-widest">Internal Tools</div>
          </div>
        </div>
      </div>
    )
  }
];

export function Services() {
  return (
    <section id="services" className="py-16 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-10 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-display leading-tight tracking-tight">
              Chosen by growing brands <br />
              <span className="text-emerald-400">from strategy to success.</span>
            </h2>
            <p className="text-sm md:text-base text-white/40 font-medium leading-relaxed">
              Helping businesses stay ahead in a fast-changing digital landscape with measurable growth.
            </p>
          </div>
          
          <div className="flex flex-col gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-emerald-500/20 rounded-[2.5rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="relative bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/5 rounded-[2rem] overflow-hidden flex flex-col md:flex-row h-auto md:h-[300px]">
                  {/* Text Content */}
                  <div className="flex-1 p-8 md:p-10 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
                        <service.badgeIcon size={14} className="text-emerald-400" />
                        <span className="text-[10px] font-semibold text-white/90 tracking-wide uppercase">{service.badge}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-bold text-emerald-400 mb-4 leading-tight font-display">
                      {service.title}
                    </h3>
                    
                    <div className="space-y-3">
                      {service.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center gap-2.5 text-sm text-white/70">
                          <div className="w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                            <CheckCircle2 size={10} className="text-emerald-500" />
                          </div>
                          <span className="font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visual Content Area */}
                  <div className="flex-1 bg-gradient-to-r from-emerald-500/[0.08] to-transparent flex items-center justify-center p-6">
                     <div className="w-full h-full max-w-[480px] scale-90">
                        {service.visual}
                     </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

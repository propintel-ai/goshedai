import { motion } from "framer-motion";
import { CheckCircle2, Zap, Shield, Laptop, MonitorSmartphone, ArrowUpRight } from "lucide-react";

import itIcon from "@assets/generated_images/3d_icon_for_it_support.png";

const services = [
  {
    title: "AI & Business Process Automation",
    badge: "Automation",
    badgeIcon: Zap,
    features: ["End-to-end process management", "Multi-platform AI integration"],
    visual: (
      <div className="relative w-full h-full flex flex-col justify-center px-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="text-3xl font-bold text-white">10%</div>
          <div className="flex items-center gap-1 text-emerald-400 text-xs font-medium">
            <ArrowUpRight size={14} />
            Increased vs Last week
          </div>
        </div>
        
        <div className="flex items-center gap-4 relative py-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping" />
            <div className="w-6 h-6 bg-emerald-500 rounded-lg rotate-45" />
          </div>
          
          <div className="flex-1 h-[2px] bg-emerald-500/20 relative">
            <div className="absolute inset-0 bg-emerald-500/40" style={{ width: '60%' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-2 bg-[#0a0a0a] border border-emerald-500/30 rounded-full text-[11px] text-white font-medium whitespace-nowrap">
              Boost Performance
            </div>
          </div>

          <div className="w-48 h-28 bg-[#0a0a0a] border border-emerald-500/20 rounded-2xl p-4 flex flex-col justify-center items-center relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-500/5" />
            <svg className="w-full h-full" viewBox="0 0 100 50">
              <path d="M 10 45 A 40 40 0 0 1 90 45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" strokeLinecap="round" />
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
              <text x="50" y="42" textAnchor="middle" fill="white" className="text-[12px] font-bold">75%</text>
            </svg>
          </div>
        </div>
        
        <div className="flex gap-8 text-[10px] font-mono text-white/40 mt-2">
          <div className="flex gap-2"><span>Profit :</span> <span className="text-white/60">Product S : $7,500</span></div>
          <div className="flex gap-2 ml-10"><span>Product A : $4,700</span></div>
        </div>
      </div>
    )
  },
  {
    title: "Proactive IT Management",
    badge: "Branding",
    badgeIcon: Laptop,
    features: ["Visual identity experts", "Brand messaging that converts"],
    visual: (
      <div className="relative w-full h-full bg-black/40 rounded-[2rem] border border-white/5 p-6 flex gap-3 overflow-hidden">
        <div className="w-[45%] flex flex-col gap-2">
          <div className="flex-1 rounded-2xl overflow-hidden relative group">
            <img src={itIcon} alt="IT" className="w-full h-full object-cover" />
            <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg border border-white/10">
              <div className="w-3 h-3 bg-orange-500 rounded-sm" />
              <span className="text-[10px] font-bold text-white">Brandong</span>
            </div>
          </div>
        </div>
        <div className="w-[55%] grid grid-cols-2 gap-2">
          <div className="bg-orange-600 rounded-xl flex items-center justify-center text-[10px] font-bold text-white/90">Primary</div>
          <div className="bg-yellow-500 rounded-xl flex items-center justify-center text-[10px] font-bold text-black/80">Second</div>
          <div className="bg-[#1a1a1a] border border-white/5 rounded-xl flex items-center justify-center text-[10px] font-bold text-white/40">Addit</div>
          <div className="bg-white rounded-xl flex items-center justify-center text-[10px] font-bold text-black/80">White</div>
          <div className="col-span-2 bg-white rounded-2xl flex flex-col items-center justify-center p-4">
            <div className="text-3xl font-bold text-black leading-none">Aa</div>
            <div className="mt-4 text-[11px] font-bold text-black">The font</div>
            <div className="text-[9px] text-black/40 uppercase">Semibold</div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "Cybersecurity Hardening",
    badge: "Campaign Setup",
    badgeIcon: Shield,
    features: ["Multi-platform integration", "End-to-end management"],
    visual: (
      <div className="relative w-full h-full flex flex-col justify-center px-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="text-3xl font-bold text-white">10%</div>
          <div className="flex items-center gap-1 text-emerald-400 text-xs font-medium">
            <ArrowUpRight size={14} />
            Increased vs Last week
          </div>
        </div>
        
        <div className="flex items-center gap-4 relative py-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping" />
            <div className="w-6 h-6 bg-emerald-500 rounded-lg rotate-45" />
          </div>
          
          <div className="flex-1 h-[2px] bg-emerald-500/20 relative">
            <div className="absolute inset-0 bg-emerald-500/40" style={{ width: '60%' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-2 bg-[#0a0a0a] border border-emerald-500/30 rounded-full text-[11px] text-white font-medium whitespace-nowrap">
              Boost Performance
            </div>
          </div>

          <div className="w-48 h-28 bg-[#0a0a0a] border border-emerald-500/20 rounded-2xl p-4 flex flex-col justify-center items-center relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-500/5" />
            <svg className="w-full h-full" viewBox="0 0 100 50">
              <path d="M 10 45 A 40 40 0 0 1 90 45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" strokeLinecap="round" />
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
              <text x="50" y="42" textAnchor="middle" fill="white" className="text-[12px] font-bold">75%</text>
            </svg>
          </div>
        </div>
        
        <div className="flex gap-8 text-[10px] font-mono text-white/40 mt-2">
          <div className="flex gap-2"><span>Profit :</span> <span className="text-white/60">Product S : $7,500</span></div>
          <div className="flex gap-2 ml-10"><span>Product A : $4,700</span></div>
        </div>
      </div>
    )
  },
  {
    title: "Web & Internal Tools",
    badge: "Branding",
    badgeIcon: MonitorSmartphone,
    features: ["Visual identity experts", "Brand messaging that converts"],
    visual: (
      <div className="relative w-full h-full bg-black/40 rounded-[2rem] border border-white/5 p-6 flex gap-3 overflow-hidden">
        <div className="w-[45%] flex flex-col gap-2">
          <div className="flex-1 rounded-2xl overflow-hidden relative group">
            <img src={itIcon} alt="IT" className="w-full h-full object-cover" />
            <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg border border-white/10">
              <div className="w-3 h-3 bg-orange-500 rounded-sm" />
              <span className="text-[10px] font-bold text-white">Brandong</span>
            </div>
          </div>
        </div>
        <div className="w-[55%] grid grid-cols-2 gap-2">
          <div className="bg-orange-600 rounded-xl flex items-center justify-center text-[10px] font-bold text-white/90">Primary</div>
          <div className="bg-yellow-500 rounded-xl flex items-center justify-center text-[10px] font-bold text-black/80">Second</div>
          <div className="bg-[#1a1a1a] border border-white/5 rounded-xl flex items-center justify-center text-[10px] font-bold text-white/40">Addit</div>
          <div className="bg-white rounded-xl flex items-center justify-center text-[10px] font-bold text-black/80">White</div>
          <div className="col-span-2 bg-white rounded-2xl flex flex-col items-center justify-center p-4">
            <div className="text-3xl font-bold text-black leading-none">Aa</div>
            <div className="mt-4 text-[11px] font-bold text-black">The font</div>
            <div className="text-[9px] text-black/40 uppercase">Semibold</div>
          </div>
        </div>
      </div>
    )
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-8 max-w-6xl mx-auto">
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
              
              <div className="relative bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row h-auto md:h-[360px]">
                {/* Text Content */}
                <div className="flex-1 p-10 md:p-14 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2">
                      <service.badgeIcon size={16} className="text-emerald-400" />
                      <span className="text-xs font-semibold text-white/90 tracking-wide uppercase">{service.badge}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight font-display">
                    {service.title}
                  </h3>
                  
                  <div className="space-y-4">
                    {service.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-3 text-base text-white/70">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                          <CheckCircle2 size={12} className="text-emerald-500" />
                        </div>
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual Content Area */}
                <div className="flex-1 bg-gradient-to-r from-emerald-500/[0.08] to-transparent flex items-center justify-center p-8">
                   <div className="w-full h-full max-w-[540px]">
                      {service.visual}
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
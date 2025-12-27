import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Users, TrendingUp, CheckCircle2 } from "lucide-react";

export function Hero() {
  return (
    <div className="relative min-h-[85vh] flex items-center pt-16 overflow-hidden bg-background">
      {/* Dynamic Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
        <motion.path
          d="M 100 200 Q 400 50 800 300"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          className="text-primary"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        />
        <motion.path
          d="M 200 600 Q 500 400 900 700"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          className="text-cyan-400"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatType: "reverse", delay: 1 }}
        />
        <motion.circle
          cx="400"
          cy="50"
          r="3"
          className="fill-primary"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.circle
          cx="500"
          cy="400"
          r="3"
          className="fill-cyan-400"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
        />
      </svg>

      {/* Gradient orbs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-20 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl translate-y-1/2" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <div className="inline-block text-xs font-bold text-emerald-400 mb-4 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 uppercase tracking-[0.2em]">
              The Virtual IT Department
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] text-white mb-6 tracking-tight">
              Elevate Your Brand <br />
              <span className="text-emerald-400 text-glow-emerald italic">With Impact.</span>
            </h1>
            <p className="text-base md:text-lg text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
              We provide digital strategies that drive visibility, engagement, and business results. Your single partner for digital transformation.
            </p>
          </motion.div>

          {/* Dashboard Cards Grid - Compact Modern Design */}
          <div className="grid md:grid-cols-2 gap-4 mb-8 max-w-4xl mx-auto relative">
            {/* Animated Connector Line between columns */}
            <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent">
              <motion.div 
                className="w-1.5 h-1.5 bg-primary rounded-full -ml-[3px]"
                animate={{ top: ["0%", "100%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </div>
            
            {/* LEFT COLUMN */}
            <div className="space-y-4">
              {/* AI Automation Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, -8, 0] }}
                transition={{ 
                  opacity: { duration: 0.6, delay: 0.1 },
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                }}
                className="relative group h-32"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-3xl opacity-20 blur-lg group-hover:opacity-30 transition-opacity" />
                <div className="relative h-full bg-gradient-to-br from-cyan-400/30 to-emerald-400/20 border border-cyan-400/50 backdrop-blur-xl rounded-3xl p-4 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full" />
                    <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Business Automation</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xl font-bold text-white">45+ hrs</p>
                      <p className="text-[10px] text-cyan-200">Saved Monthly</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-cyan-300">$8,000</p>
                      <p className="text-[10px] text-cyan-200">Cost Reduction</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Security & IT Systems Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, 8, 0] }}
                transition={{ 
                  opacity: { duration: 0.6, delay: 0.2 },
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
                }}
                className="relative group h-[220px]"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-white/5 to-transparent rounded-3xl opacity-20 blur-lg group-hover:opacity-30 transition-opacity" />
                <div className="relative h-full bg-black/60 border border-white/10 backdrop-blur-xl rounded-3xl p-5 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] text-gray-300 mb-0.5 block uppercase tracking-wider">Security Monitoring</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-white">2,847</span>
                        <span className="text-green-400 text-xs">↑</span>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-0.5">threats blocked this month</p>
                    </div>
                    <span className="text-gray-500 text-sm">•••</span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 w-16 uppercase">Malware</span>
                      <div className="flex-1 h-1.5 bg-green-400/40 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-green-400 rounded-full" 
                          initial={{ width: 0 }}
                          animate={{ width: '85%' }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 w-16 uppercase">Phishing</span>
                      <div className="flex-1 h-1.5 bg-green-400/40 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-green-400 rounded-full" 
                          initial={{ width: 0 }}
                          animate={{ width: '70%' }}
                          transition={{ duration: 1.5, delay: 0.7 }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 w-16 uppercase">Ransomware</span>
                      <div className="flex-1 h-1.5 bg-green-400/40 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-green-400 rounded-full" 
                          initial={{ width: 0 }}
                          animate={{ width: '60%' }}
                          transition={{ duration: 1.5, delay: 0.9 }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 text-[10px] text-gray-400">
                    <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-green-400 rounded-full" /> 24/7 ACTIVE</span>
                    <span className="bg-green-400/20 px-2 py-0.5 rounded text-white ml-auto">PROTECTED</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-4">
              {/* System Uptime Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, -10, 0] }}
                transition={{ 
                  opacity: { duration: 0.6, delay: 0.3 },
                  y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
                }}
                className="relative group h-32"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-white/5 to-transparent rounded-3xl opacity-20 blur-lg group-hover:opacity-30 transition-opacity" />
                <div className="relative h-full bg-black/60 border border-white/10 backdrop-blur-xl rounded-3xl p-5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-2xl font-bold text-white">99.9%</p>
                    <p className="text-[10px] text-gray-300 uppercase tracking-wider">System Uptime</p>
                  </div>
                  <div className="relative w-14 h-14">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="10" />
                      <motion.circle 
                        cx="50" cy="50" r="42" fill="none" stroke="rgb(34, 197, 94)" strokeWidth="10" 
                        strokeDasharray="263.9" 
                        initial={{ strokeDashoffset: 263.9 }}
                        animate={{ strokeDashoffset: 2.64 }}
                        transition={{ duration: 2, delay: 0.5 }}
                        strokeLinecap="round" 
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>

              {/* Business Impact Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, 6, 0] }}
                transition={{ 
                  opacity: { duration: 0.6, delay: 0.4 },
                  y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
                }}
                className="relative group h-[220px]"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-3xl opacity-20 blur-lg group-hover:opacity-30 transition-opacity" />
                <div className="relative h-full bg-gradient-to-br from-cyan-400/30 to-emerald-400/20 border border-cyan-400/50 backdrop-blur-xl rounded-3xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2.5">
                      <div className="w-2 h-2 bg-cyan-300 rounded-full" />
                      <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Productivity Gains</span>
                    </div>
                    <p className="text-lg text-white font-semibold">156K <span className="text-[10px] text-gray-300 font-normal uppercase">hours annually</span></p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <div className="flex-1 bg-cyan-300/30 border border-cyan-300/50 rounded-2xl px-3 py-3 text-center">
                        <p className="text-xl font-bold text-white">70%</p>
                        <p className="text-[10px] text-white/70 uppercase">Automation</p>
                      </div>
                      <div className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-3 py-3 text-center">
                        <p className="text-xl font-bold text-white">30%</p>
                        <p className="text-[10px] text-white/70 uppercase">IT Support</p>
                      </div>
                    </div>
                    <div className="p-2 bg-white/5 border border-white/10 rounded-xl text-[9px] text-white/60 text-center uppercase tracking-tight">
                      Combined efficiency across all departments
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex justify-center gap-4"
          >
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-semibold h-12" data-testid="button-start-audit">
              Start Your Free Audit
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5 rounded-lg font-semibold h-12" data-testid="button-learn-more">
              Learn More
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

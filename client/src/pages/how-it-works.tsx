import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { BarChart3, Shield, Zap, TrendingUp, CheckCircle2, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: BarChart3,
    title: "Initial Assessment",
    description: "Comprehensive audit of your infrastructure, security, and workflows.",
    details: ["Performance analysis", "Security audit", "Cost optimization", "Gap identification"]
  },
  {
    number: "02",
    icon: Shield,
    title: "Security Foundation",
    description: "Enterprise-grade protection setup across all endpoints.",
    details: ["Threat detection", "24/7 Monitoring", "Access controls", "Data encryption"]
  },
  {
    number: "03",
    icon: Zap,
    title: "Process Automation",
    description: "Streamlining repetitive tasks with AI-driven workflows.",
    details: ["Custom AI models", "API Integrations", "Workflow tuning", "Tool configuration"]
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Continuous Optimization",
    description: "Real-time reporting and iterative system improvements.",
    details: ["Monthly reports", "Quarterly reviews", "Performance tuning", "Growth planning"]
  }
];

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 relative">
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-50" />
      <Navbar />
      
      <main className="relative z-10 pt-32 pb-20">
        <section className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 text-white leading-tight">
              Our <span className="text-primary">Proven Process</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              From initial audit to continuous optimization, we act as your virtual IT department to drive measurable growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-16 max-w-6xl mx-auto relative mb-32">
            {/* Connection Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/10 to-transparent" />
            
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex flex-col ${i % 2 === 1 ? 'md:mt-24' : ''}`}
              >
                <div className={`flex items-center gap-4 mb-6 ${i % 2 === 1 ? 'md:flex-row-reverse md:text-right' : ''}`}>
                  <span className="text-6xl font-black text-white/10 font-display">{step.number}</span>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                
                <Card className={`relative bg-[#0a0a0a]/40 border border-white/5 backdrop-blur-xl p-10 rounded-[2.5rem] hover:border-primary/30 transition-all group ${i % 2 === 1 ? 'md:text-right' : ''}`}>
                  <h3 className="text-2xl font-bold text-white mb-4 font-display">{step.title}</h3>
                  <p className="text-white/60 mb-8 leading-relaxed">{step.description}</p>
                  
                  <div className={`grid grid-cols-2 gap-4 ${i % 2 === 1 ? 'md:flex md:flex-row-reverse flex-wrap' : ''}`}>
                    {step.details.map((detail, j) => (
                      <div key={j} className="flex items-center gap-2 group-hover:text-primary transition-colors">
                        <ArrowRight className="w-3 h-3 text-primary opacity-50" />
                        <span className="text-xs font-bold text-white/40 uppercase tracking-widest">{detail}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl font-display font-bold text-white mb-10">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              {[
                { q: "How fast is onboarding?", a: "Initial setup typically takes 2-4 weeks with zero downtime for your team." },
                { q: "Do you replace my IT person?", a: "We can act as your sole IT department or supplement your existing team with automation." },
                { q: "What's the cost structure?", a: "A single, predictable monthly fee covers everything. No hidden hourly billing." },
                { q: "Is security guaranteed?", a: "We implement enterprise-grade 24/7 monitoring and have blocked 2,800+ threats this month alone." }
              ].map((faq, i) => (
                <Card key={i} className="bg-white/5 border-white/5 p-6 rounded-2xl">
                  <h4 className="font-bold text-white mb-2">{faq.q}</h4>
                  <p className="text-sm text-white/50">{faq.a}</p>
                </Card>
              ))}
            </div>
            <Button size="lg" className="mt-16 bg-primary text-black font-black h-14 px-8 rounded-xl">
              Start Your Journey
            </Button>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

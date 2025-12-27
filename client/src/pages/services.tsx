import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Zap, Cpu, Lock, Globe, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Business Process Automation",
    description: "Eliminate repetitive tasks and streamline workflows with AI-powered automation.",
    benefits: [
      "45+ hours saved per business monthly",
      "Custom workflow automation",
      "API integrations & data synchronization",
      "Real-time monitoring & alerts"
    ]
  },
  {
    icon: Cpu,
    title: "Proactive IT Management",
    description: "24/7 monitoring and support to keep your systems running smoothly.",
    benefits: [
      "99.9% uptime guarantee",
      "Remote support & patches",
      "System health monitoring",
      "Performance optimization"
    ]
  },
  {
    icon: Lock,
    title: "Cybersecurity Hardening",
    description: "Enterprise-grade security protecting your data and infrastructure.",
    benefits: [
      "Threat detection & prevention",
      "2,847+ threats blocked monthly",
      "Compliance management",
      "Vulnerability assessments"
    ]
  },
  {
    icon: Globe,
    title: "Web & Internal Tools",
    description: "Modern web presence and custom dashboards for your business.",
    benefits: [
      "Professional web design",
      "Custom dashboards",
      "Real-time reporting",
      "Mobile-responsive solutions"
    ]
  }
];

export default function ServicesPage() {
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
              Our <span className="text-primary">Core Services</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Integrated AI and IT solutions designed to help modern small businesses scale with confidence and security.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-primary/50 to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
                <Card className="relative bg-[#0a0a0a]/60 border border-white/5 backdrop-blur-2xl rounded-[2rem] p-10 h-full hover:border-primary/30 transition-all duration-500">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 border border-primary/20 shadow-[0_0_20px_rgba(80,200,120,0.1)] group-hover:scale-110 transition-transform">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 font-display">{service.title}</h3>
                  <p className="text-white/60 mb-8 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-4 mb-10">
                    {service.benefits.map((benefit, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <div className="mt-1 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-sm font-medium text-white/80">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full bg-primary hover:bg-primary/90 text-black font-black h-12 rounded-xl shadow-[0_0_20px_rgba(80,200,120,0.2)]">
                    Learn More
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-[2.5rem] p-12 text-center backdrop-blur-sm"
          >
            <h2 className="text-3xl font-display font-bold text-white mb-4">Ready for a Smarter Business?</h2>
            <p className="text-white/60 mb-8 max-w-xl mx-auto">
              All services are available via a predictable monthly subscription. Let's build your custom roadmap today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-black font-black h-14 px-8 rounded-xl shadow-[0_0_20px_rgba(80,200,120,0.3)]">
                Schedule Your Free Audit
              </Button>
              <Button size="lg" variant="outline" className="border-white/10 text-white h-14 px-8 rounded-xl hover:bg-white/5 transition-colors">
                View All Pricing
              </Button>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

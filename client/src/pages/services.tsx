import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Zap, Cpu, Lock, Globe, CheckCircle2, TrendingUp } from "lucide-react";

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
    ],
    price: "Custom"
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
    ],
    price: "Custom"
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
    ],
    price: "Custom"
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
    ],
    price: "Custom"
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Our Services
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Four integrated services that work together to transform your business. Choose what you need or bundle everything.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-linear-to-r from-primary via-primary to-transparent rounded-2xl opacity-20 blur-lg group-hover:opacity-30 transition-opacity" />
                <div className="relative bg-card/60 border border-primary/20 backdrop-blur-xl rounded-2xl p-8">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  
                  <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    {service.benefits.map((benefit, j) => (
                      <div key={j} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                        <span className="text-sm text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg">
                    Learn More
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pricing Note */}
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-muted-foreground mb-6">All services are part of a monthly subscription starting at $499/month. Mix and match based on your needs.</p>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg">
              Get a Custom Quote
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-primary/10 to-transparent relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl font-display font-bold mb-4">Ready to Transform?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss which services are right for your business.
            </p>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg">
              Schedule Free Consultation
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

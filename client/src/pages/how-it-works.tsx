import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { BarChart3, Shield, Zap, TrendingUp, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: BarChart3,
    title: "Initial Assessment",
    description: "We conduct a comprehensive audit of your IT infrastructure, security posture, and operational workflows.",
    details: [
      "Infrastructure review",
      "Security assessment",
      "Performance analysis",
      "Gap identification"
    ]
  },
  {
    number: 2,
    icon: Shield,
    title: "Security Foundation",
    description: "We implement enterprise-grade security measures and set up monitoring across all systems.",
    details: [
      "Threat protection setup",
      "Data encryption",
      "Access controls",
      "Compliance configuration"
    ]
  },
  {
    number: 3,
    icon: Zap,
    title: "Process Automation",
    description: "We identify and automate repetitive tasks, saving your team time and reducing errors.",
    details: [
      "Workflow optimization",
      "AI automation setup",
      "Integration implementation",
      "System configuration"
    ]
  },
  {
    number: 4,
    icon: TrendingUp,
    title: "Continuous Optimization",
    description: "We monitor performance, provide reports, and continuously improve your systems.",
    details: [
      "Performance monitoring",
      "Regular reporting",
      "Quarterly reviews",
      "Strategic planning"
    ]
  }
];

const faqs = [
  {
    question: "How long does implementation take?",
    answer: "Initial setup typically takes 2-4 weeks depending on your infrastructure complexity. We work closely with your team to minimize disruption."
  },
  {
    question: "Can you integrate with our existing systems?",
    answer: "Absolutely. We specialize in integrating with existing infrastructure and can connect with virtually any platform or tool you're using."
  },
  {
    question: "What if we only need some services?",
    answer: "Perfect. You can choose individual services or bundle them together. Our pricing is flexible based on what you actually need."
  },
  {
    question: "Do you offer training and support?",
    answer: "Yes. We provide comprehensive training and 24/7 support to ensure your team gets the most out of our solutions."
  },
  {
    question: "What about data security and compliance?",
    answer: "We follow enterprise-grade security standards and can help you meet HIPAA, SOC2, and other compliance requirements."
  },
  {
    question: "How do you measure success?",
    answer: "We track metrics like uptime, automation hours saved, threats blocked, and business impact. You get monthly reports and quarterly business reviews."
  }
];

export default function HowItWorks() {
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
              How It Works
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              From assessment to optimization - our proven methodology transforms your IT operations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="bg-card/40 border-white/5 backdrop-blur-sm p-8 h-full hover:border-primary/50 transition-colors">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20 shrink-0">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-primary mb-1">Step {step.number}</div>
                        <h3 className="text-xl font-semibold">{step.title}</h3>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{step.description}</p>
                    
                    <ul className="space-y-2">
                      {step.details.map((detail, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Timeline Visual */}
            <div className="bg-gradient-to-r from-primary/10 via-transparent to-primary/10 rounded-2xl p-8 border border-primary/20 mb-16">
              <h3 className="text-2xl font-semibold mb-6 text-center">Your Journey</h3>
              <div className="grid grid-cols-4 gap-4">
                {steps.map((step, i) => (
                  <div key={i} className="text-center">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center font-semibold text-primary">
                      {step.number}
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">{step.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl translate-y-1/2" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-center mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-center text-muted-foreground">
              Everything you need to know about our process and services.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="bg-card/40 border-white/5 backdrop-blur-sm p-6 hover:border-primary/50 transition-colors cursor-pointer group">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </Card>
              </motion.div>
            ))}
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
            <h2 className="text-4xl font-display font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Schedule a free consultation with our team to discuss your specific needs.
            </p>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg">
              Schedule Your Free Audit
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

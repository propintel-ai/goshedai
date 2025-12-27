import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { BarChart3, Shield, Zap, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: BarChart3,
    title: "Assess",
    items: ["Infrastructure review", "Security audit", "Performance analysis", "Cost optimization"]
  },
  {
    icon: Shield,
    title: "Secure",
    items: ["Threat protection", "Data encryption", "Access controls", "Compliance setup"]
  },
  {
    icon: Zap,
    title: "Automate",
    items: ["Workflow optimization", "Process automation", "Integration setup", "System management"]
  },
  {
    icon: TrendingUp,
    title: "Optimize",
    items: ["Performance tuning", "Monitoring setup", "Regular reporting", "Continuous improvement"]
  }
];

export function Process() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-[10px] font-bold text-emerald-400 mb-4 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 uppercase tracking-[0.2em]">Our Promise</div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            One seamless digital solution. <br />
            <span className="text-emerald-400">Growth you feel every day.</span>
          </h2>
          <p className="text-sm text-white/40 font-medium leading-relaxed max-w-xl mx-auto">
            Our team plans, optimizes, executes, and refines everything so you move forward.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-linear-to-r from-primary via-primary to-transparent" />

            <div className="grid md:grid-cols-4 gap-8">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative"
                >
                  {/* Connection dot */}
                  <div className="hidden md:flex absolute -top-12 left-1/2 -translate-x-1/2 items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-background border-2 border-primary" />
                  </div>

                  <Card className="bg-card/40 border-white/5 backdrop-blur-sm p-6 mt-8 md:mt-0 hover:border-primary/50 transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                        <step.icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-white">{step.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {step.items.map((item, j) => (
                        <li key={j} className="text-xs text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

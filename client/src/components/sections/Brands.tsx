import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { TrendingUp, Zap, BarChart3, Lock, Shield, Cpu } from "lucide-react";

export function Brands() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Our Core Services<br />
            <span className="text-primary">That Transform Businesses</span>
          </h2>
          <p className="text-muted-foreground">
            Four integrated services that work together seamlessly to secure, automate, and accelerate your business.
          </p>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {/* Business Process Automation */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-card/40 border-white/5 backdrop-blur-sm hover:border-primary/50 transition-colors overflow-hidden">
              <div className="relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative p-8 flex items-center justify-between gap-8">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-primary" />
                      <h3 className="text-lg font-semibold">Business Process Automation</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">Save time and money by automating repetitive workflows and tasks.</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-white">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        <span>AI-powered workflow automation</span>
                      </div>
                      <div className="flex items-center gap-2 text-white">
                        <BarChart3 className="w-4 h-4 text-primary" />
                        <span>Custom integrations & APIs</span>
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block w-48 h-48 bg-primary/5 rounded-lg border border-primary/20 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-transparent rounded-lg" />
                    <Zap className="w-16 h-16 text-primary/40" />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Proactive IT Support */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="bg-card/40 border-white/5 backdrop-blur-sm hover:border-primary/50 transition-colors overflow-hidden">
              <div className="relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative p-8 flex items-center justify-between gap-8">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-primary" />
                      <h3 className="text-lg font-semibold">Proactive IT Management</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">We fix problems before they happen with 24/7 monitoring and support.</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-white">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        <span>System monitoring & maintenance</span>
                      </div>
                      <div className="flex items-center gap-2 text-white">
                        <BarChart3 className="w-4 h-4 text-primary" />
                        <span>Remote support & patch management</span>
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block w-48">
                    <div className="space-y-3">
                      <div className="text-sm text-muted-foreground">System Health</div>
                      <div className="text-xs text-primary">99.9% uptime maintained</div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span>Servers</span>
                        <span>Optimal</span>
                      </div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span>Services</span>
                        <span>Running</span>
                      </div>
                      <div className="relative w-24 h-24 mx-auto">
                        <div className="w-full h-full rounded-full border-4 border-primary/30 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-lg font-bold text-primary">✓</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Cybersecurity */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-card/40 border-white/5 backdrop-blur-sm hover:border-primary/50 transition-colors overflow-hidden">
              <div className="relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative p-8 flex items-center justify-between gap-8">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-primary" />
                      <h3 className="text-lg font-semibold">Cybersecurity Hardening</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">Enterprise-grade security that protects your data and infrastructure.</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-white">
                        <Shield className="w-4 h-4 text-primary" />
                        <span>Threat detection & prevention</span>
                      </div>
                      <div className="flex items-center gap-2 text-white">
                        <BarChart3 className="w-4 h-4 text-primary" />
                        <span>Compliance & vulnerability management</span>
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block w-48 h-48 bg-primary/5 rounded-lg border border-primary/20 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-transparent rounded-lg" />
                    <Shield className="w-16 h-16 text-primary/40" />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Web & Internal Tools */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="bg-card/40 border-white/5 backdrop-blur-sm hover:border-primary/50 transition-colors overflow-hidden">
              <div className="relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative p-8 flex items-center justify-between gap-8">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <h3 className="text-lg font-semibold">Web & Internal Tools</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">Build your digital presence and custom tools to manage your business.</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-white">
                        <Zap className="w-4 h-4 text-primary" />
                        <span>Modern web design & development</span>
                      </div>
                      <div className="flex items-center gap-2 text-white">
                        <BarChart3 className="w-4 h-4 text-primary" />
                        <span>Custom dashboards & reporting tools</span>
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block w-48 h-48 bg-primary/5 rounded-lg border border-primary/20 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-transparent rounded-lg" />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

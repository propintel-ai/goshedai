import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, CheckCircle2 } from "lucide-react";
import personImg from "@assets/generated_images/professional_person_portrait.png";

const stats = [
  { label: "Satisfied Clients", value: "150+" },
  { label: "Systems Secured", value: "1000+" }
];

export function CTA() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

      <div className="container relative z-10 mx-auto px-4 md:px-6 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-sm text-primary font-medium mb-4">The Partnership</div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Your Virtual IT Department <br />
            <span className="text-primary">Ready to Scale Your Business.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Stats Badges */}
            <div className="space-y-3">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 w-fit"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">{stat.label}: <span className="text-primary font-bold">{stat.value}</span></span>
                </motion.div>
              ))}
            </div>

            {/* Value Proposition */}
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground">
                No more juggling vendors. One monthly subscription covers AI automation, IT support, security, and web solutions. Simple. Predictable. Powerful.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Flat monthly pricing - no surprises</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Dedicated account manager</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>24/7 monitoring and support</span>
                </li>
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-semibold h-12">
                Schedule Free Consultation
              </Button>
              <Button variant="outline" className="w-full border-white/20 rounded-lg font-semibold h-12">
                View Pricing
              </Button>
            </div>

            {/* Contact Info */}
            <div className="space-y-3 pt-6 border-t border-white/5">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">24/7 Support</p>
                  <p className="font-semibold">(888) 555-SHED</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Let's Talk</p>
                  <p className="font-semibold">hello@goshed.ai</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Image + Overlay Cards */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[500px]"
          >
            <div className="absolute -inset-1 bg-linear-to-r from-primary via-transparent to-transparent rounded-2xl opacity-30 blur-lg" />
            <div className="relative bg-card border border-primary/20 rounded-2xl overflow-hidden h-full flex items-center justify-center">
              <img src={personImg} alt="Professional" className="w-full h-full object-cover" />
            </div>

            {/* Overlay Stats Cards */}
            <motion.div 
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -left-4 bg-card/90 backdrop-blur-xl border border-primary/30 rounded-2xl p-4 max-w-xs"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-xs font-medium text-primary">Enterprise Security</span>
              </div>
              <p className="text-xs text-muted-foreground">All systems monitored and protected 24/7</p>
            </motion.div>

            <motion.div 
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-4 -right-4 bg-primary/20 backdrop-blur-xl border border-primary/40 rounded-2xl p-4 max-w-xs"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-xs font-medium text-primary">Hours Saved Monthly</span>
              </div>
              <p className="text-xs text-muted-foreground">45+ hours through AI automation</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="container relative z-10 mx-auto px-4 md:px-6 border-t border-white/5 pt-12">
        <div className="max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-display font-bold mb-2">Ready to Transform?</h3>
              <p className="text-muted-foreground mb-4">Get a free IT infrastructure assessment today. No credit card required.</p>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg">
                Get Your Free Audit
              </Button>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Get Monthly Insights</h3>
              <div className="flex gap-2">
                <Input 
                  placeholder="Enter your email"
                  className="bg-card/50 border-white/10 rounded-lg flex-1"
                />
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg px-6">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

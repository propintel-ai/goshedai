import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Users, Zap, Target, Heart } from "lucide-react";

const values = [
  {
    icon: Zap,
    title: "Fast & Efficient",
    description: "We work quickly without sacrificing quality. Your time is valuable."
  },
  {
    icon: Target,
    title: "Results-Driven",
    description: "Every solution is measured by real business impact and ROI."
  },
  {
    icon: Heart,
    title: "Customer-Focused",
    description: "Your success is our success. We're committed to your growth."
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Industry veterans with decades of combined experience."
  }
];

const team = [
  { name: "Leadership Team", role: "Guiding Vision & Strategy", count: "10+ years avg experience" },
  { name: "Engineering Team", role: "Building Solutions", count: "50+ projects delivered" },
  { name: "Support Team", role: "24/7 Customer Care", count: "150+ happy clients" },
  { name: "Operations Team", role: "Ensuring Excellence", count: "1000+ systems managed" }
];

export default function About() {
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
              About Goshed.ai
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              We're on a mission to transform how small and mid-market businesses operate through intelligent automation, proactive IT management, and enterprise-grade security.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-20">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h2 className="text-3xl font-display font-bold">Our Mission</h2>
              <p className="text-muted-foreground text-lg">
                To empower small and mid-market businesses by providing access to enterprise-level IT solutions and automation at a price they can afford.
              </p>
              <p className="text-muted-foreground">
                We believe that great technology shouldn't be reserved for large enterprises. Every business deserves a reliable, secure, and efficient IT operation.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h2 className="text-3xl font-display font-bold">Our Vision</h2>
              <p className="text-muted-foreground text-lg">
                A world where every business, regardless of size, operates with the efficiency, security, and intelligence of a Fortune 500 company.
              </p>
              <p className="text-muted-foreground">
                We're building the virtual IT department that every business needs - combining AI automation, proactive support, security expertise, and web solutions into one integrated service.
              </p>
            </motion.div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 max-w-5xl mx-auto mb-20">
            {[
              { value: "150+", label: "Happy Clients" },
              { value: "1000+", label: "Systems Managed" },
              { value: "2,847", label: "Threats Blocked/Month" },
              { value: "45+", label: "Hours Saved/Month" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card/40 border border-primary/20 rounded-xl p-6 text-center"
              >
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-transparent relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground">
              These principles guide everything we do.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-card/40 border-white/5 backdrop-blur-sm p-8 hover:border-primary/50 transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">Our Team</h2>
            <p className="text-muted-foreground">
              Industry experts dedicated to your success.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-card/40 border-white/5 backdrop-blur-sm p-8 text-center hover:border-primary/50 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-primary/20 mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-sm text-primary mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.count}</p>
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
            <h2 className="text-4xl font-display font-bold mb-4">Join Our Growing Community</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Discover how we can help your business run smarter, safer, and faster.
            </p>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg">
              Schedule a Consultation
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

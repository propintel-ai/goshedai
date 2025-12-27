import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Showcase() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-3">
              <h2 className="text-4xl md:text-5xl font-display font-bold">
                One Seamless <br />
                <span className="text-primary">Digital Solution</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Growth you can feel and see. Everything integrated. Everything automated. Everything secure.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-1 bg-primary rounded-full" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Unified Management</h3>
                  <p className="text-sm text-muted-foreground">Control all your IT, security, and automation from one dashboard</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-1 bg-primary rounded-full" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Real-time Intelligence</h3>
                  <p className="text-sm text-muted-foreground">AI-powered insights guide every decision you make</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-1 bg-primary rounded-full" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Predictive Protection</h3>
                  <p className="text-sm text-muted-foreground">Stay ahead of threats before they impact your business</p>
                </div>
              </div>
            </div>

            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-semibold mt-6">
              Learn More
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-linear-to-r from-primary via-transparent to-transparent rounded-2xl opacity-30 blur-lg" />
            <div className="relative bg-card border border-primary/20 rounded-2xl p-8 backdrop-blur-xl overflow-hidden">
              <div className="space-y-4">
                <div className="h-3 bg-primary/30 rounded w-3/4" />
                <div className="h-3 bg-primary/20 rounded w-1/2" />
                <div className="mt-8 space-y-3">
                  <div className="h-2 bg-primary/25 rounded w-full" />
                  <div className="h-2 bg-primary/25 rounded w-full" />
                  <div className="h-2 bg-primary/25 rounded w-4/5" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

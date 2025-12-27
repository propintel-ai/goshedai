import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  "No hourly billing surprises - flat monthly rate",
  "Dedicated account manager who knows your business",
  "Quarterly technology strategy reviews",
  "Enterprise-grade security tools included",
  "Unlimited remote support for your team",
  "Custom automation workflows built for you"
];

export function ValueProp() {
  return (
    <section className="py-24 border-y border-white/5 bg-linear-to-b from-card to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Stop Fighting Technology. <br />
              Start Using It to Win.
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Traditional IT support is reactive—they wait for things to break. Goshed.ai is proactive. We use AI to monitor your systems and automate your workflows, so you can focus on growth, not glitches.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-white text-background hover:bg-white/90 rounded-full font-semibold">
              Schedule Your Free Audit
            </Button>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-1 bg-linear-to-r from-primary via-emerald-400 to-primary rounded-2xl opacity-20 blur-lg" />
            <div className="relative bg-card border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                  <div>
                    <div className="text-sm text-muted-foreground">Average Response Time</div>
                    <div className="text-2xl font-bold text-primary">&lt; 15 Minutes</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Uptime Guarantee</div>
                    <div className="text-2xl font-bold text-primary">99.99%</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Threats Blocked (Last 30 Days)</span>
                    <span className="text-emerald-400">1,240+</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[95%]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Hours Saved via Automation</span>
                    <span className="text-primary">45 hrs/mo</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[75%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

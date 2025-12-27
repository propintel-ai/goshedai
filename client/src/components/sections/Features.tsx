import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const problems = [
  { text: "Reactive IT - waiting for systems to break" },
  { text: "Cybersecurity threats going undetected" },
  { text: "Manual tasks wasting hours every week" },
  { text: "Data scattered across multiple platforms" },
  { text: "No unified support or accountability" },
];

const solutions = [
  { text: "Proactive monitoring that prevents incidents" },
  { text: "Advanced threat detection & response 24/7" },
  { text: "AI automation saving 45+ hours monthly" },
  { text: "Centralized management & real-time reporting" },
  { text: "Single partner handling all IT needs" },
];

export function Features() {
  return (
    <section className="py-16 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs text-primary font-medium mb-3 uppercase tracking-widest">The Gap We Close</div>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">
            Stop struggling with IT.<br />
            <span className="text-primary">Start scaling with confidence.</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto relative">
          {/* SVG Lines from center */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <svg className="absolute w-full h-full max-w-2xl" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid meet">
              {/* Lines connecting to left problems */}
              {[0, 1, 2, 3, 4].map((i) => {
                const startY = 250;
                const startX = 200;
                const endX = 50;
                const endY = 80 + i * 90;
                return (
                  <line
                    key={`left-${i}`}
                    x1={startX}
                    y1={startY}
                    x2={endX}
                    y2={endY}
                    stroke="rgb(80, 200, 120)"
                    strokeWidth="1.5"
                    opacity="0.4"
                  />
                );
              })}
              
              {/* Lines connecting to right solutions */}
              {[0, 1, 2, 3, 4].map((i) => {
                const startY = 250;
                const startX = 200;
                const endX = 350;
                const endY = 80 + i * 90;
                return (
                  <line
                    key={`right-${i}`}
                    x1={startX}
                    y1={startY}
                    x2={endX}
                    y2={endY}
                    stroke="rgb(80, 200, 120)"
                    strokeWidth="1.5"
                    opacity="0.4"
                  />
                );
              })}
            </svg>

            {/* Center Hub */}
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative w-28 h-28 rounded-full border-2 border-primary flex items-center justify-center bg-primary/15 shadow-lg"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-transparent" />
              <div className="relative w-16 h-16 rounded-full bg-primary/40 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-primary/60" />
              </div>
            </motion.div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
            {/* Left Column - Problems */}
            <div className="md:col-span-2 space-y-4">
              {problems.map((problem, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group"
                >
                  <div className="bg-gradient-to-br from-red-950/30 to-red-900/20 border border-red-500/30 hover:border-red-500/50 rounded-xl p-4 transition-all duration-300 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-500/70 group-hover:text-red-500 shrink-0 mt-0.5 transition-colors" />
                      <p className="text-sm text-gray-300 group-hover:text-white transition-colors leading-relaxed">
                        {problem.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Center - Spacer */}
            <div className="hidden md:block" />

            {/* Right Column - Solutions */}
            <div className="md:col-span-2 space-y-4">
              {solutions.map((solution, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group"
                >
                  <div className="bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/40 hover:border-primary/60 rounded-xl p-4 transition-all duration-300 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary/70 group-hover:text-primary shrink-0 mt-0.5 transition-colors" />
                      <p className="text-sm text-gray-300 group-hover:text-white transition-colors leading-relaxed">
                        {solution.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

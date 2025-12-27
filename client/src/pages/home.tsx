import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Brands } from "@/components/sections/Brands";
import { Services } from "@/components/sections/Services";
import { Partnership } from "@/components/sections/Partnership";
import { Process } from "@/components/sections/Process";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 relative">
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-50" />
      
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Brands />
        <Services />
        <Partnership />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

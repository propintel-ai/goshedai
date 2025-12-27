import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-display font-bold mb-8">Terms of Service</h1>
          <div className="space-y-6 text-muted-foreground">
            <p>
              Welcome to Goshed.ai. These Terms of Service govern your access to and use of our services.
            </p>
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Acceptance of Terms</h2>
              <p>By accessing and using Goshed.ai, you accept and agree to be bound by the terms and provision of this agreement.</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Use License</h2>
              <p>Permission is granted to temporarily download one copy of the materials on Goshed.ai for personal, non-commercial transitory viewing only.</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Disclaimer</h2>
              <p>The materials on Goshed.ai are provided on an 'as is' basis. Goshed.ai makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Limitations</h2>
              <p>In no event shall Goshed.ai or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Goshed.ai.</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Contact Us</h2>
              <p>If you have any questions about these Terms of Service, please contact us at hello@goshed.ai</p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

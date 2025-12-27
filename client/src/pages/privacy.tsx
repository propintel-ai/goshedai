import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-display font-bold mb-8">Privacy Policy</h1>
          <div className="space-y-6 text-muted-foreground">
            <p>
              Your privacy is important to us. This privacy policy explains how Goshed.ai collects, uses, discloses, and safeguards your information.
            </p>
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Information We Collect</h2>
              <p>We collect information you provide directly, such as contact information and service preferences.</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">How We Use Your Information</h2>
              <p>We use your information to provide, maintain, and improve our services, and to communicate with you.</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Data Security</h2>
              <p>We implement appropriate technical and organizational measures to protect your personal information.</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Contact Us</h2>
              <p>If you have questions about this privacy policy, please contact us at hello@goshed.ai</p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

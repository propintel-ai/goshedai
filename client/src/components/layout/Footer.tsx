import { Link } from "wouter";
import { Mail, Phone } from "lucide-react";
import logo from "@assets/goshed_logo.png";

export function Footer() {
  return (
    <footer className="bg-[#020817] border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6 py-20">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="md:col-span-1 space-y-6">
            <Link href="/" className="cursor-pointer block">
              <img src={logo} alt="goshed.ai" className="h-8 w-auto" />
            </Link>
            <p className="text-sm text-white/40 leading-relaxed">
              Your virtual AI-driven IT department. <br /> Run smarter, safer, faster.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                  <Phone className="w-4 h-4 text-emerald-500" />
                </div>
                <a href="tel:+18885555743" className="text-sm font-bold text-white/60 hover:text-emerald-400 transition-colors">
                  (888) 555-SHED
                </a>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                  <Mail className="w-4 h-4 text-emerald-500" />
                </div>
                <a href="mailto:hello@goshed.ai" className="text-sm font-bold text-white/60 hover:text-emerald-400 transition-colors">
                  hello@goshed.ai
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  AI Automation
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Managed IT
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Cybersecurity
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Web Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  About Us
                </Link>
              </li>
              <li>
                <a href="mailto:contact@goshed.ai" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get monthly insights on IT security and automation.
            </p>
            <div className="flex gap-2">
              <input 
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-card/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Goshed.ai. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">
              Twitter
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

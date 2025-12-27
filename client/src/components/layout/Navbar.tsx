import * as React from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { 
  Menu, X, Zap, Shield, Laptop, MonitorSmartphone, 
  BarChart3, TrendingUp, Users, Mail, Phone,
  Lock, Cpu, Server, Globe, Rocket, HelpCircle,
  FileText, Briefcase, BookOpen, MessageSquare
} from "lucide-react";
import logo from "@assets/goshed_logo.png";

const menuData = {
  product: {
    label: "Product",
    sections: [
      {
        title: "Key Capabilities",
        description: "Practical solutions that build your business efficiency and security.",
        items: [
          { title: "Business Process Automation", icon: Zap, href: "#services" },
          { title: "Proactive IT Management", icon: Laptop, href: "#services" },
          { title: "Cybersecurity Hardening", icon: Shield, href: "#services" },
          { title: "Operational Intelligence", icon: Cpu, href: "#services" },
        ]
      },
      {
        title: "Platform Features",
        description: "Experience-driven tools designed for high-pressure scenarios.",
        items: [
          { title: "Virtual IT Dashboards", icon: Server, href: "#services" },
          { title: "AI Workflow Engine", icon: Rocket, href: "#services" },
          { title: "Threat Monitoring", icon: Lock, href: "#services" },
          { title: "Growth Analytics", icon: BarChart3, href: "#services" },
        ]
      }
    ],
    featured: {
      title: "Market Leader 2025",
      description: "Named a Leader in Small Business AI & Security Platforms, Q4 2025.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop",
      badge: "AI Excellence"
    }
  },
  solutions: {
    label: "Solutions",
    sections: [
      {
        title: "By Use Case",
        description: "Purpose-built solutions to address critical business challenges.",
        items: [
          { title: "Automation Readiness", icon: Zap, href: "#how-it-works" },
          { title: "IT Lifecycle Management", icon: Users, href: "#how-it-works" },
          { title: "Security Assessments", icon: Shield, href: "#how-it-works" },
          { title: "Scale Operations", icon: TrendingUp, href: "#how-it-works" },
        ]
      },
      {
        title: "By Industry",
        description: "IT and AI solutions that speak your industry's language.",
        items: [
          { title: "Professional Services", icon: Briefcase, href: "#how-it-works" },
          { title: "E-commerce & Retail", icon: MonitorSmartphone, href: "#how-it-works" },
          { title: "Healthcare & HIPAA", icon: Lock, href: "#how-it-works" },
          { title: "Finance & Legal", icon: FileText, href: "#how-it-works" },
        ]
      }
    ],
    cta: {
      title: "Get Expert Guidance",
      description: "Our experts are here to help you reach peak operational performance.",
      buttonText: "Request Strategy Session",
      icon: MessageSquare
    }
  },
  resources: {
    label: "Resources",
    items: [
      { title: "Documentation", icon: FileText, description: "Technical guides and implementation docs" },
      { title: "Case Studies", icon: BookOpen, description: "See how we've helped other businesses" },
      { title: "Help Center", icon: HelpCircle, description: "Get support and find answers" },
      { title: "Security Center", icon: Lock, description: "Transparency and protection reports" }
    ]
  }
};

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#020817]/85 backdrop-blur-xl border-b border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20 relative">
          {/* Logo */}
          <Link href="/" className="cursor-pointer flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img src={logo} alt="goshed.ai" className="h-8 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <NavigationMenu>
              <NavigationMenuList className="gap-2">
                {/* Product Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-sm font-medium text-white/70 hover:text-white data-[state=open]:text-emerald-400">
                    {menuData.product.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[900px] gap-8 p-8 grid-cols-12 bg-[#050b1a] border border-white/10 shadow-2xl rounded-3xl overflow-hidden">
                      <div className="col-span-8 grid grid-cols-2 gap-x-12 gap-y-10">
                        {menuData.product.sections.map((section) => (
                          <div key={section.title} className="space-y-4">
                            <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">{section.title}</h4>
                            <p className="text-[11px] text-white/40 leading-relaxed mb-6">{section.description}</p>
                            <ul className="space-y-4">
                              {section.items.map((item) => (
                                <ListItem key={item.title} title={item.title} href={item.href} icon={item.icon} />
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="col-span-4 relative overflow-hidden rounded-2xl group border border-white/5 bg-white/5">
                        <img src={menuData.product.featured.image} alt="Featured" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050b1a] via-[#050b1a]/40 to-transparent" />
                        <div className="relative h-full p-6 flex flex-col justify-end space-y-3">
                          <span className="inline-block text-[9px] font-black text-emerald-400 uppercase tracking-widest px-2 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20 w-fit">
                            {menuData.product.featured.badge}
                          </span>
                          <h4 className="text-lg font-bold text-white leading-tight">{menuData.product.featured.title}</h4>
                          <p className="text-xs text-white/60 leading-relaxed">{menuData.product.featured.description}</p>
                          <a href="#services" className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-2 mt-2">
                            Learn more <span className="text-lg">→</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Solutions Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-sm font-medium text-white/70 hover:text-white data-[state=open]:text-emerald-400">
                    {menuData.solutions.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[800px] gap-8 p-8 grid-cols-12 bg-[#050b1a] border border-white/10 shadow-2xl rounded-3xl">
                      <div className="col-span-8 grid grid-cols-2 gap-x-12">
                        {menuData.solutions.sections.map((section) => (
                          <div key={section.title} className="space-y-6">
                            <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">{section.title}</h4>
                            <ul className="space-y-4">
                              {section.items.map((item) => (
                                <ListItem key={item.title} title={item.title} href={item.href} icon={item.icon} />
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="col-span-4 flex flex-col justify-between p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
                        <div className="space-y-4">
                          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <menuData.solutions.cta.icon className="w-5 h-5 text-emerald-400" />
                          </div>
                          <h4 className="text-base font-bold text-white">{menuData.solutions.cta.title}</h4>
                          <p className="text-xs text-white/50 leading-relaxed">{menuData.solutions.cta.description}</p>
                        </div>
                        <Button className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs rounded-xl h-11 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                          {menuData.solutions.cta.buttonText}
                        </Button>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Resources Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-sm font-medium text-white/70 hover:text-white data-[state=open]:text-emerald-400">
                    {menuData.resources.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[450px] p-6 grid gap-4 bg-[#050b1a] border border-white/10 shadow-2xl rounded-3xl">
                      <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] px-2 mb-2">Platform Support</h4>
                      <ul className="grid gap-2">
                        {menuData.resources.items.map((item) => (
                          <ListItem key={item.title} title={item.title} href="#" icon={item.icon}>
                            {item.description}
                          </ListItem>
                        ))}
                      </ul>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="#about">
                    <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent text-white/70 hover:text-white")}>
                      Company
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" className="text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 px-4">
              Login
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-black font-black px-6 rounded-xl h-11 shadow-[0_0_20px_rgba(80,200,120,0.3)] transition-transform hover:scale-105">
              Schedule a demo
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white/70 hover:text-white transition-colors p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-[#020817] z-50 p-6 overflow-y-auto animate-in fade-in slide-in-from-top-4">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Capabilities</p>
              <div className="grid grid-cols-1 gap-2">
                {menuData.product.sections[0].items.map(item => (
                  <a key={item.title} href={item.href} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5" onClick={() => setIsOpen(false)}>
                    <item.icon className="w-5 h-5 text-emerald-400" />
                    <span className="text-sm font-medium text-white">{item.title}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Solutions</p>
              <div className="grid grid-cols-1 gap-2">
                {menuData.solutions.sections[0].items.map(item => (
                  <a key={item.title} href={item.href} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5" onClick={() => setIsOpen(false)}>
                    <item.icon className="w-5 h-5 text-emerald-400" />
                    <span className="text-sm font-medium text-white">{item.title}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="pt-8 border-t border-white/10 flex flex-col gap-4">
              <Button variant="outline" className="w-full h-12 rounded-xl border-white/10 text-white hover:bg-white/5">
                Login
              </Button>
              <Button className="w-full h-12 rounded-xl bg-primary text-black font-black">
                Schedule a demo
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { icon?: any }
>(({ className, title, children, icon: Icon, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "group block select-none rounded-xl p-3 leading-none no-underline outline-none transition-all hover:bg-white/5 focus:bg-white/5",
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-4">
            {Icon && (
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all duration-300">
                <Icon className="w-5 h-5 text-emerald-400 group-hover:text-emerald-300" />
              </div>
            )}
            <div className="space-y-1">
              <div className="text-[13px] font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                {title}
                <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-emerald-400">→</span>
              </div>
              {children && (
                <p className="line-clamp-2 text-[11px] leading-relaxed text-white/40 group-hover:text-white/60 transition-colors">
                  {children}
                </p>
              )}
            </div>
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

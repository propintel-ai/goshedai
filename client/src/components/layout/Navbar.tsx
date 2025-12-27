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
import { Menu, X, Zap, Shield, Laptop, MonitorSmartphone, BarChart3, TrendingUp, Users, Mail } from "lucide-react";
import logo from "@assets/goshed_logo.png";

const services = [
  {
    title: "Business Process Automation",
    description: "Save time and money by automating repetitive workflows.",
    icon: Zap,
    href: "#services",
  },
  {
    title: "Proactive IT Management",
    description: "Your virtual AI-driven IT department, always on.",
    icon: Laptop,
    href: "#services",
  },
  {
    title: "Cybersecurity Hardening",
    description: "Comprehensive threat protection and 24/7 monitoring.",
    icon: Shield,
    href: "#services",
  },
  {
    title: "Web & Internal Tools",
    description: "Modern digital solutions built for your business growth.",
    icon: MonitorSmartphone,
    href: "#services",
  },
];

const solutions = [
  {
    title: "Managed IT Support",
    description: "Proactive maintenance and expert support for your team.",
    icon: Users,
    href: "#how-it-works",
  },
  {
    title: "Workflow Optimization",
    description: "Streamline your business operations with custom AI.",
    icon: BarChart3,
    href: "#how-it-works",
  },
  {
    title: "Digital Transformation",
    description: "Modernize your stack for a faster, safer business.",
    icon: TrendingUp,
    href: "#how-it-works",
  },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#020817]/80 backdrop-blur-md border-b border-white/5">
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
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-sm font-medium text-white/70 hover:text-white data-[state=open]:text-white">
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[600px] gap-3 p-6 grid-cols-2 bg-[#0a0a0a] border border-white/10 shadow-2xl rounded-2xl">
                      <div className="col-span-2 mb-2">
                        <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Core Capabilities</h4>
                      </div>
                      {services.map((service) => (
                        <ListItem
                          key={service.title}
                          title={service.title}
                          href={service.href}
                          icon={service.icon}
                        >
                          {service.description}
                        </ListItem>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-sm font-medium text-white/70 hover:text-white data-[state=open]:text-white">
                    Solutions
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[600px] gap-3 p-6 grid-cols-2 bg-[#0a0a0a] border border-white/10 shadow-2xl rounded-2xl">
                      <div className="col-span-1 space-y-3">
                        <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-4">By Use Case</h4>
                        {solutions.map((solution) => (
                          <ListItem
                            key={solution.title}
                            title={solution.title}
                            href={solution.href}
                            icon={solution.icon}
                            className="p-3"
                          >
                            {solution.description}
                          </ListItem>
                        ))}
                      </div>
                      <div className="col-span-1 bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-6 flex flex-col justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-white mb-2">Ready to transform?</h4>
                          <p className="text-xs text-white/60 leading-relaxed">
                            Schedule a free 15-minute consultation to see how we can automate your business.
                          </p>
                        </div>
                        <Button className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs">
                          Book a Call
                        </Button>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="#about">
                    <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent text-white/70 hover:text-white")}>
                      About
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
            <Button className="bg-primary hover:bg-primary/90 text-black font-bold px-6 rounded-lg h-10 shadow-[0_0_15px_rgba(80,200,120,0.2)]">
              Schedule a demo
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white/70 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-[#020817] border-b border-white/10 p-6 space-y-6 animate-in slide-in-from-top-2">
          <div className="space-y-4">
            <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Navigation</p>
            <a href="#services" className="block text-lg font-medium text-white" onClick={() => setIsOpen(false)}>Services</a>
            <a href="#how-it-works" className="block text-lg font-medium text-white" onClick={() => setIsOpen(false)}>Solutions</a>
            <a href="#about" className="block text-lg font-medium text-white" onClick={() => setIsOpen(false)}>About</a>
          </div>
          <div className="pt-6 border-t border-white/5 space-y-4">
            <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/5">
              Login
            </Button>
            <Button className="w-full bg-primary text-black font-bold">
              Schedule a demo
            </Button>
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
            "block select-none space-y-1 rounded-xl p-4 leading-none no-underline outline-none transition-colors hover:bg-white/5 hover:text-accent-foreground focus:bg-white/5 focus:text-accent-foreground group",
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                <Icon className="w-4 h-4 text-emerald-500" />
              </div>
            )}
            <div>
              <div className="text-sm font-bold text-white mb-1">{title}</div>
              <p className="line-clamp-2 text-xs leading-snug text-white/40">
                {children}
              </p>
            </div>
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

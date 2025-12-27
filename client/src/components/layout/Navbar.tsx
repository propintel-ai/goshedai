import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@assets/goshed_logo.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-center h-16 relative">
          {/* Logo */}
          <Link href="/" className="absolute left-0 cursor-pointer flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img src={logo} alt="goshed.ai" className="h-8 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Services</a>
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">How it Works</a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">About</a>
          </div>

          {/* Get Started Button */}
          <Button className="absolute right-0 hidden md:block bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6">
            Get Started
          </Button>

          {/* Mobile Menu Toggle */}
          <button 
            className="absolute right-0 md:hidden text-muted-foreground hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-white/10 p-4 space-y-4 animate-in slide-in-from-top-2">
          <a href="#services" className="block text-sm font-medium text-muted-foreground hover:text-white" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#how-it-works" className="block text-sm font-medium text-muted-foreground hover:text-white" onClick={() => setIsOpen(false)}>How it Works</a>
          <a href="#about" className="block text-sm font-medium text-muted-foreground hover:text-white" onClick={() => setIsOpen(false)}>About</a>
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
}

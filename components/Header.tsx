"use client"

import { useState } from "react";
import { Menu, X } from "lucide-react";
import BloomLogo from "./BloomLogo";
import { Button } from "./ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container flex h-16 items-center justify-between">
        <BloomLogo />
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            About
          </a>
          <a href="#teams" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Our Teams
          </a>
          <a href="#join" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Join Us
          </a>
          <Button variant="bloom" size="sm">
            Apply Now
          </Button>
        </nav>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border shadow-card animate-fade-in">
          <nav className="container flex flex-col gap-4 py-6">
            <a 
              href="#about" 
              className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            <a 
              href="#teams" 
              className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Our Teams
            </a>
            <a 
              href="#join" 
              className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Join Us
            </a>
            <Button variant="bloom" className="w-full mt-2">
              Apply Now
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

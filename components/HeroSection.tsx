"use client"

import { Button } from "./ui/button";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden gradient-hero py-12 md:py-20">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-bloom-pink/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-bloom-peach/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left animate-fade-in">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-foreground">
              Beauty that<br />
              <span className="italic">blooms</span> careers.
            </h1>
            
            <p className="text-muted-foreground text-lg max-w-md mx-auto lg:mx-0">
              Bloom-ty delivers convenient, affordable, high-quality beauty services — while empowering beauty professionals with the training, support, and opportunities to build sustainable careers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="bloom" size="lg">
                Join Bloom-ty
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground">
              For stylists, trainees, and beauty professionals ready to grow.
            </p>
          </div>
          
          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative rounded-3xl overflow-hidden shadow-glow">
              <img
                src="/assets/hero-team.jpg"
                alt="Bloom-ty team of diverse beauty professionals"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-bloom-coral/20 rounded-full blur-2xl" />
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-bloom-pink/30 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

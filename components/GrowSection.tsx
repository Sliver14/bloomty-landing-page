"use client"

import { Check } from "lucide-react";
import { Button } from "./ui/button";

const benefits = [
  "Flexible opportunities to earn and grow",
  "Ongoing education and hands-on training",
  "Support from a community-powered beauty brand",
  "Access to tools, mentorship, and future leadership paths",
];

const GrowSection = () => {
  return (
    <section id="join" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4 animate-fade-in">
            <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground">
              Grow with Bloom-ty
            </h2>
            <p className="text-muted-foreground text-lg">
              We're building the next generation of beauty professionals — and we'd love to meet you.
            </p>
          </div>

          <ul className="space-y-4 text-left max-w-md mx-auto">
            {benefits.map((benefit, index) => (
              <li 
                key={index} 
                className="flex items-start gap-3 animate-fade-in"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-bloom-coral/20 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-primary" />
                </span>
                <span className="text-foreground">{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-3 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <Button variant="bloom" size="lg">
              Apply to Join Bloom-ty
            </Button>
            <p className="text-sm text-muted-foreground">
              Complete a short form — a member of our team will reach out soon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrowSection;

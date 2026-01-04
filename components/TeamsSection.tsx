"use client"

import { Button } from "./ui/button";
import { ChevronRight } from "lucide-react";

const TeamsSection = () => {
  return (
    <section id="teams" className="py-16 md:py-24 gradient-hero">
      <div className="container">
        <div className="text-center space-y-4 mb-12 animate-fade-in">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground">
            <span className="italic">On-Demand Beauty.</span> Community-Powered.{" "}
            <span className="italic">Designed for You.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Bloom-ty connects clients with trusted professionals while empowering the next generation of trailblazers through{" "}
            <span className="text-primary font-medium">training, opportunity, and community.</span>
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h3 className="font-display text-2xl font-medium text-foreground">Bloom Teams</h3>
            <p className="text-muted-foreground">
              At Bloom-ty, our teams are intentionally built to serve with <strong>care</strong>.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Certified Stylists Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-card group animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <img
                src="/assets/stylist.jpg"
                alt="Certified Stylist at work"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                <h4 className="font-display text-xl font-medium mb-2">Certified Stylists</h4>
                <p className="text-sm opacity-90">
                  Provide professional services with experience and integrity.
                </p>
              </div>
            </div>

            {/* Trainees Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-card group animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <img
                src="/assets/trainee.jpg"
                alt="Trainee learning hands-on"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                <h4 className="font-display text-xl font-medium mb-2">Trainees</h4>
                <p className="text-sm opacity-90">
                  Participate in guided hands-on learning focused on skill-building, client care, and service excellence as they prepare for licensure.
                </p>
              </div>
            </div>
          </div>

          <p className="text-center text-muted-foreground italic">
            Whether you're an experienced professional or just beginning your journey, there's a place for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" className="group">
              Join as a Stylist
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="bloom" className="group">
              Join as a Trainee
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <blockquote className="text-center">
            <p className="font-display text-xl md:text-2xl italic text-foreground">
              "Community at Bloom-ty means growing together and serving with care."
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default TeamsSection;

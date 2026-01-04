"use client"

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Instagram, Music2, Facebook } from "lucide-react";
import { toast } from "sonner";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thanks for subscribing! We'll keep you updated.");
      setEmail("");
    }
  };

  return (
    <section className="py-16 md:py-24 gradient-hero">
      <div className="container">
        <div className="max-w-xl mx-auto text-center space-y-8">
          <div className="space-y-4 animate-fade-in">
            <h2 className="font-display text-2xl md:text-3xl font-medium uppercase tracking-wide text-foreground">
              Stay Connected
            </h2>
            <p className="text-muted-foreground">
              Be the first to know when Bloom-ty launches and new opportunities open.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-12 rounded-full bg-card border-border focus:border-primary"
              required
            />
            <Button type="submit" variant="bloom" className="h-12">
              Subscribe
            </Button>
          </form>

          <div className="flex items-center justify-center gap-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="TikTok"
            >
              <Music2 className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "0.3s" }}>
            Follow us on Instagram, TikTok, and Facebook to stay connected.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;

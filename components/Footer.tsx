"use client"

import BloomLogo from "./BloomLogo";

const Footer = () => {
  return (
    <footer className="py-8 bg-background border-t border-border">
      <div className="container">
        <div className="flex flex-col items-center gap-6">
          <BloomLogo />
          
          <p className="text-xs text-muted-foreground text-center max-w-2xl leading-relaxed">
            Bloom-ty is currently operating as a training-based beauty platform. Services provided during pilot phases are educational and supervised.
          </p>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Coming Soon</span>
            <span>•</span>
            <span>© Bloom-ty {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

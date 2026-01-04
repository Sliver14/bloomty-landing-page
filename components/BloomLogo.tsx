"use client"

const BloomLogo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-float"
      >
        {/* Center circle */}
        <circle cx="16" cy="16" r="4" fill="hsl(var(--bloom-gold))" />
        
        {/* Petals */}
        <ellipse cx="16" cy="8" rx="3.5" ry="5" fill="hsl(var(--bloom-coral))" />
        <ellipse cx="16" cy="24" rx="3.5" ry="5" fill="hsl(var(--bloom-coral))" />
        <ellipse cx="8" cy="16" rx="5" ry="3.5" fill="hsl(var(--bloom-coral))" />
        <ellipse cx="24" cy="16" rx="5" ry="3.5" fill="hsl(var(--bloom-coral))" />
        
        {/* Diagonal petals */}
        <ellipse
          cx="10"
          cy="10"
          rx="3"
          ry="4.5"
          fill="hsl(var(--bloom-peach))"
          transform="rotate(-45 10 10)"
        />
        <ellipse
          cx="22"
          cy="10"
          rx="3"
          ry="4.5"
          fill="hsl(var(--bloom-peach))"
          transform="rotate(45 22 10)"
        />
        <ellipse
          cx="10"
          cy="22"
          rx="3"
          ry="4.5"
          fill="hsl(var(--bloom-peach))"
          transform="rotate(45 10 22)"
        />
        <ellipse
          cx="22"
          cy="22"
          rx="3"
          ry="4.5"
          fill="hsl(var(--bloom-peach))"
          transform="rotate(-45 22 22)"
        />
      </svg>
      <span className="font-display text-xl font-semibold tracking-wide text-foreground">
        BLOOM-TY
      </span>
    </div>
  );
};

export default BloomLogo;

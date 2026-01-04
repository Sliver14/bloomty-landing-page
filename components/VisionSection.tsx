"use client"


const VisionSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Our Vision */}
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />
              <h3 className="font-display text-xl font-medium text-foreground">Our Vision</h3>
              <div className="h-px flex-1 bg-border" />
            </div>
            <p className="text-muted-foreground text-center leading-relaxed">
              To beautify communities by honoring the uniqueness of every individual and building a trusted beauty ecosystem rooted in exceptional service and professional growth.
            </p>
          </div>

          {/* Our Visionary */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />
              <h3 className="font-display text-xl font-medium text-foreground">Our Visionary</h3>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-28 h-28 rounded-xl overflow-hidden shadow-soft">
                <img
                  src="/assets/founder.jpg"
                  alt="Lisa, Visionary of Bloom-ty"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-foreground font-medium">Lisa...</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;

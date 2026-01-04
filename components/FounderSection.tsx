"use client"


const FounderSection = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-[200px_1fr] gap-8 items-start">
            <div className="mx-auto md:mx-0 animate-fade-in">
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden shadow-card">
                <img
                  src="/assets/founder.jpg"
                  alt="Lisa, Founder of Bloom-ty"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="space-y-4 text-center md:text-left animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground">
                  Meet the Heart Behind Bloom-ty
                </h2>
                <p className="text-muted-foreground mt-1">— Built by Lisa</p>
              </div>
              
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Bloom-ty was created from a belief that beauty professionals deserve more — more support, more opportunity, and more ownership over their future.
                </p>
                <p>
                  After witnessing firsthand the challenges many beauty professionals face — limited growth, inconsistent income, and loss of support — Lisa set out to build something different. Bloom-ty is designed to unite firm and fearless beauty talent while delivering seamless, affordable experiences to clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;

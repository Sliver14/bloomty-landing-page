"use client"

const MissionSection = () => {
  return (
    <section className="py-16 gradient-hero">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          <div className="gradient-card rounded-3xl p-8 md:p-12 shadow-card text-center space-y-4 animate-fade-in">
            <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground">
              Our Mission
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              To deliver convenient, affordable, and high-quality beauty experiences while equipping beauty professionals with the training and support to build sustainable careers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;

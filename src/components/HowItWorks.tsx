import { Megaphone, Droplets, Users } from "lucide-react";

const steps = [
  {
    icon: Megaphone,
    step: "01",
    title: "Submit Your Ad",
    description: "Upload your brand creative and campaign details. Our team reviews and optimizes for maximum impact on bottle surfaces.",
  },
  {
    icon: Droplets,
    step: "02",
    title: "We Print & Distribute",
    description: "Your advertisement is printed on premium reusable water bottles and distributed for free at high-traffic locations.",
  },
  {
    icon: Users,
    step: "03",
    title: "Reach Thousands",
    description: "Consumers use your branded bottles daily, generating continuous impressions and organic brand exposure.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Simple Process</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-4 mb-6 text-foreground">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Get your brand in front of thousands with our streamlined three-step process.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={step.step}
              className="relative group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent -translate-x-1/2" />
              )}
              
              <div className="bg-card rounded-2xl p-8 shadow-sm border border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300 h-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center shadow-glow">
                    <step.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <span className="font-display text-4xl font-bold text-muted/50 group-hover:text-primary/20 transition-colors">
                    {step.step}
                  </span>
                </div>
                
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

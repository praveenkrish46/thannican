import { Target, TrendingUp, Leaf, Heart, Eye, DollarSign } from "lucide-react";

const benefits = [
  {
    icon: Eye,
    title: "Maximum Visibility",
    description: "Your brand travels with consumers everywhere—gym, office, commute, and beyond.",
  },
  {
    icon: DollarSign,
    title: "Cost-Effective",
    description: "Lower cost-per-impression than traditional advertising with longer brand exposure.",
  },
  {
    icon: Target,
    title: "Targeted Reach",
    description: "Distribute at specific locations to reach your ideal demographic precisely.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Reusable bottles reduce plastic waste, aligning your brand with sustainability.",
  },
  {
    icon: Heart,
    title: "Positive Association",
    description: "Consumers love free products, creating goodwill and positive brand sentiment.",
  },
  {
    icon: TrendingUp,
    title: "Measurable Results",
    description: "Track distribution, engagement, and brand recall with our analytics dashboard.",
  },
];

const Benefits = () => {
  return (
    <section id="benefits" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-4 mb-6 text-foreground">
            Benefits for Advertisers
          </h2>
          <p className="text-muted-foreground text-lg">
            Maximize your marketing ROI with our innovative approach to brand visibility.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="group p-6 rounded-2xl bg-gradient-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-gradient-hero group-hover:shadow-glow transition-all duration-300">
                <benefit.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              
              <h3 className="font-display text-lg font-semibold mb-2 text-foreground">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;

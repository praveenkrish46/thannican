import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-surface" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium text-primary">Revolutionary Advertising</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Free Water Bottles,{" "}
              <span className="text-gradient">Powerful Ads</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              We distribute free premium water bottles to consumers while placing your brand directly in their hands. 
              High visibility, zero waste, maximum impact.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl">
                Advertise With Us
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="hero-outline" size="xl">
                <Play className="w-5 h-5" />
                Watch Demo
              </Button>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="font-display text-3xl font-bold text-foreground">500K+</p>
                <p className="text-sm text-muted-foreground">Bottles Distributed</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="font-display text-3xl font-bold text-foreground">150+</p>
                <p className="text-sm text-muted-foreground">Brand Partners</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="font-display text-3xl font-bold text-foreground">2M+</p>
                <p className="text-sm text-muted-foreground">Daily Impressions</p>
              </div>
            </div>
          </div>
          
          {/* Right visual */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-72 h-96 md:w-80 md:h-[28rem]">
              {/* Floating bottle mockup placeholder */}
              <div className="absolute inset-0 bg-gradient-card rounded-3xl shadow-lg border border-border/50 flex items-center justify-center animate-float">
                <div className="text-center space-y-4 p-8">
                  <div className="w-20 h-32 mx-auto bg-gradient-hero rounded-xl opacity-80" />
                  <p className="text-sm font-medium text-muted-foreground">Your Ad Here</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-2xl blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-2xl blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

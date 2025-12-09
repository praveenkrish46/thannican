import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Droplet, Globe, Users, ArrowRight } from "lucide-react";

const impactStats = [
  { value: "₹5L+", label: "Donated to Clean Water Initiatives" },
  { value: "10K+", label: "People with Better Water Access" },
  { value: "50+", label: "Villages Reached" },
];

const values = [
  {
    icon: Heart,
    title: "Social Responsibility",
    description:
      "₹1 from every bottle sold goes directly to funding clean water initiatives in underserved communities across India.",
  },
  {
    icon: Globe,
    title: "Environmental Sustainability",
    description:
      "Our reusable bottles reduce single-use plastic waste. Each bottle prevents dozens of disposable bottles from entering landfills.",
  },
  {
    icon: Users,
    title: "Community Impact",
    description:
      "We partner with local NGOs to identify communities that need clean water access the most, ensuring maximum impact.",
  },
];

const Mission = () => {
  return (
    <>
      <Helmet>
        <title>Our Mission - AdH2O Social Impact</title>
        <meta
          name="description"
          content="Learn about AdH2O's commitment to providing clean water access. ₹1 from every bottle funds clean water initiatives in underserved communities."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          {/* Hero */}
          <section className="relative overflow-hidden bg-gradient-hero py-20 lg:py-32">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-background blur-3xl" />
              <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-background blur-3xl" />
            </div>
            <div className="container relative mx-auto px-4">
              <div className="mx-auto max-w-3xl text-center">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5">
                  <Heart className="h-4 w-4 text-primary-foreground" />
                  <span className="text-sm font-medium text-primary-foreground">Social Impact</span>
                </div>
                <h1 className="font-display text-4xl font-bold text-primary-foreground md:text-5xl lg:text-6xl">
                  Every Bottle, A Drop of Change
                </h1>
                <p className="mt-6 text-lg text-primary-foreground/80">
                  At AdH2O, we believe access to clean water is a fundamental right. That's why 
                  we've committed to giving back with every bottle we distribute.
                </p>
              </div>
            </div>
          </section>

          {/* Impact Stats */}
          <section className="bg-background py-16">
            <div className="container mx-auto px-4">
              <div className="grid gap-8 md:grid-cols-3">
                {impactStats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display text-4xl font-bold text-primary lg:text-5xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Our Commitment */}
          <section className="bg-muted/30 py-16">
            <div className="container mx-auto px-4">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                  Our Commitment
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  We're not just an advertising platform. We're a movement to create 
                  positive change in the world, one bottle at a time.
                </p>
              </div>

              <div className="mt-12 grid gap-8 lg:grid-cols-3">
                {values.map((value) => (
                  <div
                    key={value.title}
                    className="rounded-2xl bg-card p-8 shadow-sm"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                      <value.icon className="h-7 w-7 text-accent" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="bg-background py-16">
            <div className="container mx-auto px-4">
              <div className="mx-auto max-w-3xl text-center">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5">
                  <Droplet className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">₹1 Per Bottle</span>
                </div>
                <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                  How Your Bottles Make a Difference
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  For every bottle we produce, ₹1 goes directly to our clean water fund. 
                  This money is used to install hand pumps, water purifiers, and sustainable 
                  water solutions in rural communities that lack access to clean drinking water.
                </p>
                <p className="mt-4 text-muted-foreground">
                  By choosing to advertise or distribute with AdH2O, you're not just 
                  promoting a brand or hosting an event—you're contributing to life-changing 
                  infrastructure for families who need it most.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-accent py-16">
            <div className="container mx-auto px-4 text-center">
              <h2 className="font-display text-3xl font-bold text-accent-foreground md:text-4xl">
                Join the Movement
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-accent-foreground/80">
                Partner with us and be part of something bigger. Every campaign, 
                every event, every bottle makes a difference.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Button asChild variant="secondary" size="lg">
                  <Link to="/advertise">
                    Advertise With Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="border-2 border-accent-foreground/30 bg-transparent text-accent-foreground hover:bg-accent-foreground/10"
                >
                  <Link to="/distribute">Get Free Bottles</Link>
                </Button>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Mission;
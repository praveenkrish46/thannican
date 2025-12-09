import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DistributorLeadForm from "@/components/DistributorLeadForm";
import { CheckCircle, Droplet, Calendar, Package } from "lucide-react";

const benefits = [
  {
    icon: Droplet,
    title: "100% Free",
    description: "No cost to you. Bottles are fully sponsored by our advertising partners.",
  },
  {
    icon: Package,
    title: "Premium Quality",
    description: "High-quality, reusable bottles your guests will actually want to keep.",
  },
  {
    icon: Calendar,
    title: "Flexible Timing",
    description: "Whether it's next week or next year, we'll work with your timeline.",
  },
];

const idealFor = [
  "Marathons and sporting events",
  "Corporate conferences and seminars",
  "Music festivals and concerts",
  "University events and orientations",
  "Trade shows and exhibitions",
  "Community gatherings and fairs",
];

const Distribute = () => {
  return (
    <>
      <Helmet>
        <title>Get Free Bottles - AdH2O Distribution Partner</title>
        <meta
          name="description"
          content="Get free, ad-sponsored water bottles for your event. Perfect for marathons, conferences, festivals, and more. Zero cost, premium quality."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          {/* Hero */}
          <section className="bg-gradient-surface py-16 lg:py-24">
            <div className="container mx-auto px-4">
              <div className="mx-auto max-w-3xl text-center">
                <h1 className="font-display text-4xl font-bold text-foreground md:text-5xl">
                  Free Hydration for{" "}
                  <span className="text-gradient-accent">Your Event</span>
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                  Keep your attendees hydrated without impacting your budget. 
                  Our ad-sponsored bottles are completely free for event organizers, 
                  venues, and retailers.
                </p>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="bg-background py-16">
            <div className="container mx-auto px-4">
              <div className="grid gap-8 md:grid-cols-3">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="rounded-xl border border-border bg-card p-6 text-center"
                  >
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                      <benefit.icon className="h-7 w-7 text-accent" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Form Section */}
          <section className="bg-muted/30 py-16">
            <div className="container mx-auto px-4">
              <div className="grid gap-12 lg:grid-cols-2">
                <div>
                  <h2 className="font-display text-3xl font-bold text-foreground">
                    Ideal For
                  </h2>
                  <p className="mt-4 text-muted-foreground">
                    AdH2O bottles are perfect for any event where attendees 
                    need to stay hydrated. Here are some examples:
                  </p>
                  <ul className="mt-8 space-y-4">
                    {idealFor.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-card p-8 shadow-lg">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Request Free Bottles
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Tell us about your event and we'll get back to you with availability.
                  </p>
                  <div className="mt-6">
                    <DistributorLeadForm />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Distribute;
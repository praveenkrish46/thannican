import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdvertiserLeadForm from "@/components/AdvertiserLeadForm";
import { CheckCircle, TrendingUp, Eye, Users } from "lucide-react";

const benefits = [
  {
    icon: Eye,
    title: "Premium Visibility",
    description: "Your brand stays in consumers' hands for hours, creating lasting impressions.",
  },
  {
    icon: TrendingUp,
    title: "High ROI",
    description: "Cost-per-impression as low as ₹0.02 with measurable results.",
  },
  {
    icon: Users,
    title: "Targeted Reach",
    description: "Reach active, engaged audiences at events, gyms, and retail locations.",
  },
];

const includes = [
  "Custom bottle design with your branding",
  "Distribution at premium locations",
  "Detailed analytics and reporting",
  "Dedicated account manager",
  "Flexible campaign durations",
  "Social media integration options",
];

const Advertise = () => {
  return (
    <>
      <Helmet>
        <title>Advertise With AdH2O - High ROI Bottle Advertising</title>
        <meta
          name="description"
          content="Reach thousands of engaged consumers with AdH2O bottle advertising. Low cost-per-impression, high visibility, and measurable results."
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
                  Put Your Brand in{" "}
                  <span className="text-gradient">Thousands of Hands</span>
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                  AdH2O bottle advertising delivers unmatched visibility and engagement. 
                  Your brand travels with consumers throughout their day, creating multiple 
                  touchpoints and lasting impressions.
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
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                      <benefit.icon className="h-7 w-7 text-primary" />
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
                    What's Included
                  </h2>
                  <p className="mt-4 text-muted-foreground">
                    Every AdH2O campaign is designed to maximize your brand's impact 
                    while making the process seamless for you.
                  </p>
                  <ul className="mt-8 space-y-4">
                    {includes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-card p-8 shadow-lg">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Request a Quote
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Fill out the form below and our team will reach out within 24 hours.
                  </p>
                  <div className="mt-6">
                    <AdvertiserLeadForm />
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

export default Advertise;
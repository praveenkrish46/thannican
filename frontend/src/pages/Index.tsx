import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import Benefits from "@/components/Benefits";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>AdH2O - Free Ad-Sponsored Water Bottles for Events & Retail</title>
        <meta
          name="description"
          content="AdH2O connects advertisers with engaged audiences through free, ad-sponsored water bottles. High ROI advertising for brands, free hydration for events."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <HowItWorks />
          <Benefits />

          {/* CTA Section */}
          <section className="bg-gradient-hero py-20">
            <div className="container mx-auto px-4 text-center">
              <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-4xl">
                Ready to Get Started?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80">
                Whether you're a brand looking for high-impact advertising or an event manager 
                seeking free hydration solutions, we're here to help.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Button asChild variant="secondary" size="lg">
                  <Link to="/advertise">
                    I'm an Advertiser
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="border-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Link to="/distribute">I'm a Distributor</Link>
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

export default Index;
import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import Process from "@/components/site/Process";
import Industries from "@/components/site/Industries";
import Portfolio from "@/components/site/Portfolio";
import WhyUs from "@/components/site/WhyUs";
import Pricing from "@/components/site/Pricing";
import AddOns from "@/components/site/AddOns";
import Testimonials from "@/components/site/Testimonials";
import Faq from "@/components/site/Faq";
import ContactSection from "@/components/site/ContactSection";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "TISWEBX — Websites That Build Brands. Drive Growth." },
      {
        name: "description",
        content:
          "TISWEBX designs and develops modern, responsive, high-performance websites for businesses, startups, entrepreneurs and brands. Premium website design from ₹7,999.",
      },
      { property: "og:title", content: "TISWEBX — Websites That Build Brands. Drive Growth." },
      {
        property: "og:description",
        content:
          "Premium website design and development agency. Custom, mobile-first, SEO-optimised websites built to attract customers and grow your business.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <Industries />
      <Portfolio />
      <WhyUs />
      <Pricing />
      <AddOns />
      <Testimonials />
      <Faq />
      <ContactSection />
    </>
  );
}
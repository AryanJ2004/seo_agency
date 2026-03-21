import Benefits from "@/components/Benefits";
import BlogSection from "@/components/BlogSection";
import CaseStudies from "@/components/CaseStudies";
import CTABanner from "@/components/CTABanner";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import ServiceDetails from "@/components/ServiceDetails";
import ServicesGrid from "@/components/ServicesGrid";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import TrustedBy from "@/components/TrustedBy";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <ServicesGrid />
        <ServiceDetails />
        <HowItWorks />
        <Stats />
        <CaseStudies />
        <Benefits />
        <Pricing />
        <Testimonials />
        <FAQ />
        <BlogSection />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}

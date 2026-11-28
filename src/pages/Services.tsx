import Navbar from "@/components/Navbar";
import { useMeta } from "@/hooks/use-meta";
import ServicesSection from "@/components/ServicesSection";
import IndustriesSection from "@/components/IndustriesSection";
import ProcessSection from "@/components/ProcessSection";
import TechStackSection from "@/components/TechStackSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Services = () => {
  useMeta(
    "Services - Web Development, Automation & Software Solutions | TechHim",
    "Explore TechHim Solutions' services including custom web development, UI/UX design, business automation, API integration, and cloud deployment tailored for growing businesses."
  );
  return (
  <>
    <Navbar />
    <main className="pt-24">
      <ServicesSection showAll />
      <ProcessSection />
      <IndustriesSection />
      <TechStackSection />
      <CaseStudiesSection limit={4} />
      <CTASection />
    </main>
    <Footer />
  </>
  );
};

export default Services;

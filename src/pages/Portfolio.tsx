import Navbar from "@/components/Navbar";
import { useMeta } from "@/hooks/use-meta";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import NumbersSection from "@/components/NumbersSection";
import ClientsMarquee from "@/components/ClientsMarquee";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Portfolio = () => {
  useMeta(
    "Portfolio & Case Studies - TechHim Solutions",
    "Browse TechHim Solutions' portfolio of delivered web apps, automation systems, and digital products with real client results and case studies."
  );
  return (
  <>
    <Navbar />
    <main className="pt-24">
      <CaseStudiesSection />
      <NumbersSection />
      <ClientsMarquee />
      <TestimonialsSection />
      <CTASection />
    </main>
    <Footer />
  </>
  );
};

export default Portfolio;

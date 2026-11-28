import Navbar from "@/components/Navbar";
import { useMeta } from "@/hooks/use-meta";
import IndustriesSection from "@/components/IndustriesSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import NumbersSection from "@/components/NumbersSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Industries = () => {
  useMeta(
    "Industries We Serve - TechHim Solutions",
    "TechHim Solutions delivers tailored technology solutions across healthcare, e-commerce, education, finance, real estate, and logistics industries."
  );
  return (
  <>
    <Navbar />
    <main className="pt-24">
      <IndustriesSection />
      <CaseStudiesSection limit={4} />
      <NumbersSection />
      <CTASection />
    </main>
    <Footer />
  </>
  );
};

export default Industries;

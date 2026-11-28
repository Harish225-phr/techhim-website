import Navbar from "@/components/Navbar";
import { useMeta } from "@/hooks/use-meta";
import CareersSection from "@/components/CareersSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Careers = () => {
  useMeta(
    "Careers - Join the TechHim Solutions Team",
    "Explore open roles at TechHim Solutions. We're hiring developers, designers, and automation engineers passionate about building impactful digital products."
  );
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <CareersSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default Careers;

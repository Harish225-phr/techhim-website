import Navbar from "@/components/Navbar";
import { useMeta } from "@/hooks/use-meta";
import AboutSection from "@/components/AboutSection";
import TimelineSection from "@/components/TimelineSection";
import NumbersSection from "@/components/NumbersSection";
import AchievementsSection from "@/components/AchievementsSection";
import TechStackSection from "@/components/TechStackSection";
import ClientsMarquee from "@/components/ClientsMarquee";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const About = () => {
  useMeta(
    "About TechHim Solutions - Our Story, Team & Mission",
    "Learn about TechHim Solutions, a team of passionate developers and designers building scalable web apps, automation systems, and digital products for modern businesses."
  );
  return (
  <>
    <Navbar />
    <main className="pt-24">
      <AboutSection />
      <TimelineSection />
      <NumbersSection />
      <AchievementsSection />
      <TechStackSection />
      <ClientsMarquee />
      <TestimonialsSection />
      <CTASection />
    </main>
    <Footer />
  </>
  );
};

export default About;

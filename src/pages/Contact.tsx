import Navbar from "@/components/Navbar";
import { useMeta } from "@/hooks/use-meta";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

const Contact = () => {
  useMeta(
    "Contact TechHim Solutions - Let's Build Together",
    "Get in touch with TechHim Solutions for web development, automation, and digital transformation projects. Reach us via email, phone, or the contact form."
  );
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <ContactSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
};

export default Contact;

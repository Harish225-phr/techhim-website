import Navbar from "@/components/Navbar";
import { useMeta } from "@/hooks/use-meta";
import BlogSection from "@/components/BlogSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Blog = () => {
  useMeta(
    "Blog - Insights on Web, Automation & Tech | TechHim Solutions",
    "Read the TechHim Solutions blog for articles on web development trends, business automation, software architecture, and digital transformation strategies."
  );
  return (
  <>
    <Navbar />
    <main className="pt-24">
      <BlogSection />
      <CTASection />
    </main>
    <Footer />
  </>
  );
};

export default Blog;

import Navbar from "@/components/Navbar";
import { useMeta } from "@/hooks/use-meta";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import TechStackSection from "@/components/TechStackSection";
import { motion } from "framer-motion";
import { 
  Building2, 
  CheckCircle2, 
  Code2, 
  Database, 
  Globe2, 
  Laptop, 
  Layers, 
  Mail,
  MapPin, 
  PhoneCall, 
  Rocket, 
  Server, 
  ShieldCheck, 
  Sparkles 
} from "lucide-react";
import { Link } from "react-router-dom";

const SoftwareSolutionsHimachal = () => {
  useMeta(
    "Best Software Solution in Himachal Pradesh | IT Solutions & Web Development Company - TechHim",
    "TechHim Solutions is the #1 best IT solution, website & software development company in Himachal Pradesh. Providing custom software, web apps, CRM, billing systems & digital automation across Shimla, Solan, Dharamshala, Kangra, Mandi, Kullu, and Manali."
  );

  const districts = [
    "Shimla", "Dharamshala", "Solan", "Mandi", "Kullu & Manali", 
    "Kangra", "Bilaspur", "Hamirpur", "Una", "Chamba", "Sirmaur", "Kinnaur"
  ];

  const solutions = [
    {
      title: "Custom Software Development",
      desc: "Tailored enterprise ERP, billing systems, inventory software, and automated business management tools built for Himachal industries.",
      icon: Code2
    },
    {
      title: "Website & Web App Development",
      desc: "Ultra-fast, responsive, modern React/Next.js websites, tourism portals, hotel booking engines, and e-commerce platforms.",
      icon: Globe2
    },
    {
      title: "Hotel & Tourism Management Software",
      desc: "Specialized software solutions for Himachal's booming hospitality and tourism sector with reservation tracking and invoicing.",
      icon: Building2
    },
    {
      title: "Cloud & Database Solutions",
      desc: "Secure cloud hosting, reliable database architecture, API integrations, and robust 24/7 data backup mechanisms.",
      icon: Database
    },
    {
      title: "Mobile App Development",
      desc: "High-performance iOS and Android mobile applications designed to give your Himachal business a seamless digital presence.",
      icon: Laptop
    },
    {
      title: "Automation & IT Consulting",
      desc: "End-to-end IT modernization, workflow automation, and strategic advisory from founder Harish Parihar and team.",
      icon: Rocket
    }
  ];

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen">
        {/* Hero Section */}
        <section className="section-padding relative overflow-hidden">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-xs font-semibold text-primary backdrop-blur-md">
                <Sparkles size={14} />
                #1 IT & Software Company in Himachal Pradesh
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-[1.15] md:text-6xl text-foreground">
                Best <span className="gradient-text">Software Solution</span> in Himachal Pradesh
              </h1>
              <p className="mt-6 text-base md:text-xl text-muted-foreground leading-relaxed">
                Empowering businesses, hoteliers, educational institutes, and startups across Himachal Pradesh with world-class custom software development, modern web applications, and cutting-edge IT services.
              </p>

              <div className="mt-8 flex flex-wrap gap-4 justify-center">
                <Link
                  to="/contact"
                  className="gradient-btn rounded-xl px-8 py-4 text-sm font-semibold"
                >
                  Get Free Consultation
                </Link>
                <a
                  href="mailto:harish@techhim.online"
                  className="glass-card glass-card-hover rounded-xl px-8 py-4 text-sm font-semibold text-foreground border border-border"
                >
                  Contact Harish Parihar
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Why TechHim for Himachal */}
        <section className="section-padding bg-card/40 border-y border-border/50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Himachal Pride & Excellence</span>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-5xl">
                Why We Are The <span className="gradient-text">Top Choice in Himachal</span>
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
                Founded by Himachal native Harish Parihar, TechHim Solutions brings Silicon Valley level engineering standards right to Devbhoomi Himachal.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {solutions.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card glow-border rounded-2xl p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="mb-3 font-display text-xl font-bold text-foreground">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Regional Coverage */}
        <section className="section-padding">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="glass-card glow-border rounded-3xl p-8 md:p-12 text-center">
              <MapPin className="h-10 w-10 text-primary mx-auto mb-4" />
              <h2 className="font-display text-2xl md:text-4xl font-bold text-foreground">
                Delivering IT Solutions Across All Himachal Districts
              </h2>
              <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
                No matter where your venture is located, our remote-first and on-site engineering team serves you with excellence.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {districts.map((district) => (
                  <span
                    key={district}
                    className="rounded-full bg-secondary/80 border border-primary/20 px-4 py-2 text-xs md:text-sm font-medium text-foreground hover:border-primary transition-colors"
                  >
                    {district}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SEO Features Section */}
        <section className="section-padding bg-card/20 border-t border-border/50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <div>
                <span className="text-sm font-semibold text-primary uppercase">Reliable & Scalable</span>
                <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl text-foreground">
                  Complete Digital Transformation For Himachal Enterprises
                </h2>
                <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                  TechHim Solutions delivers fast, secure, search-engine-optimized websites and custom enterprise software that help Himachal businesses rank #1 on Google, capture qualified leads, and automate operational workflows.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    "100% Custom Code with Zero Bloat",
                    "SEO-Engineered for Top Himachal & National Rankings",
                    "High-Speed Cloud Hosting with 99.9% Uptime",
                    "Direct Support and Architecture led by Harish Parihar",
                    "Affordable & Transparent Pricing for Himachal Startups"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                      <CheckCircle2 size={18} className="text-primary shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card glow-border rounded-3xl p-8 space-y-6">
                <h3 className="font-display text-xl font-bold text-foreground">
                  Ready to upgrade your software & web presence?
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Connect with Harish Parihar and the TechHim Solutions technical team today for a tailored proposal.
                </p>
                <div className="pt-2">
                  <a
                    href="mailto:harish@techhim.online"
                    className="gradient-btn inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold w-full justify-center"
                  >
                    <Mail size={16} /> Contact: harish@techhim.online
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TechStackSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default SoftwareSolutionsHimachal;

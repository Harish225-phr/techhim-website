import Navbar from "@/components/Navbar";
import { useMeta } from "@/hooks/use-meta";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { motion } from "framer-motion";
import { Award, Briefcase, Code, Compass, Mail, MapPin, Sparkles, Star, Terminal } from "lucide-react";
import founderImg from "@/assets/image.png";

const HarishParihar = () => {
  useMeta(
    "Harish Parihar - Founder & CEO of TechHim Solutions | Tech Leader & Innovator",
    "Harish Parihar is the Founder & CEO of TechHim Solutions, pioneering IT solutions, modern web platforms, enterprise software, and automation for companies across Himachal Pradesh, India, and globally."
  );

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen">
        {/* Hero Section */}
        <section className="section-padding relative overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-5xl"
            >
              <div className="glass-card glow-border rounded-3xl p-8 md:p-14">
                <div className="flex flex-col items-center gap-10 md:flex-row md:items-start">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="relative h-64 w-64 md:h-80 md:w-80 flex-shrink-0 overflow-hidden rounded-3xl border-2 border-primary/40 shadow-2xl"
                  >
                    <img
                      src={founderImg}
                      alt="Harish Parihar - Founder & CEO of TechHim Solutions"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-center">
                      <span className="inline-block rounded-full bg-primary/20 backdrop-blur-md px-3 py-1 text-xs font-semibold text-primary">
                        Founder & CEO
                      </span>
                    </div>
                  </motion.div>

                  <div className="flex-1 text-center md:text-left">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                      <Sparkles size={14} />
                      Visionary Leadership
                    </div>
                    <h1 className="font-display text-3xl font-extrabold md:text-5xl lg:text-6xl text-foreground">
                      Harish <span className="gradient-text">Parihar</span>
                    </h1>
                    <p className="mt-2 text-lg font-medium text-primary">
                      Founder, Chief Executive Officer & Lead Technologist at TechHim Solutions
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground md:justify-start">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={16} className="text-primary" />
                        Himachal Pradesh / Zirakpur, India
                      </span>
                      <a
                        href="mailto:harish@techhim.online"
                        className="flex items-center gap-1.5 hover:text-primary transition-colors"
                      >
                        <Mail size={16} className="text-primary" />
                        harish@techhim.online
                      </a>
                    </div>

                    <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                      Harish Parihar is the driving force behind <strong>TechHim Solutions</strong>. Born with roots in Himachal Pradesh, Harish combines technical brilliance with entrepreneurial foresight, taking software development, modern web ecosystems, enterprise cloud tools, and intelligent automation systems to new heights.
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                      As CEO, Harish manages company direction, client delivery, innovation architecture, and strategic growth. He is committed to putting Himachal Pradesh on the global technology map as a powerhouse for software development, IT consultation, and digital innovation.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
                      <a
                        href="mailto:harish@techhim.online"
                        className="gradient-btn rounded-xl px-6 py-3 text-sm font-semibold"
                      >
                        Contact Harish Directly
                      </a>
                      <a
                        href="/softwer-soltion-himachal"
                        className="glass-card glass-card-hover rounded-xl px-6 py-3 text-sm font-semibold text-foreground border border-border"
                      >
                        Himachal IT Solutions
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Core Competencies & Highlights */}
        <section className="section-padding bg-card/30 border-y border-border/50">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <span className="mb-2 inline-block text-sm font-semibold text-primary">Executive Profile</span>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Leadership, Vision & <span className="gradient-text">Expertise</span>
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
              <div className="glass-card glow-border rounded-2xl p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-display text-xl font-bold text-foreground">Founder & CEO</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Architecting TechHim Solutions from the ground up, directing strategy, company culture, client success, and innovative digital product delivery.
                </p>
              </div>

              <div className="glass-card glow-border rounded-2xl p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-display text-xl font-bold text-foreground">Full-Stack & Systems Expert</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Hands-on engineering mastery with React, TypeScript, cloud infrastructure, microservices, databases, and automated workflow pipelines.
                </p>
              </div>

              <div className="glass-card glow-border rounded-2xl p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Compass className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-display text-xl font-bold text-foreground">Himachal Tech Pioneer</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Pioneering modern tech hubs and software development services across Himachal Pradesh, empowering regional businesses and youth with tech opportunities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Words from CEO */}
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl glass-card glow-border rounded-3xl p-8 md:p-12 text-center">
              <Star className="h-10 w-10 text-primary mx-auto mb-4" />
              <blockquote className="text-lg md:text-2xl font-medium italic text-foreground leading-relaxed">
                "Our vision at TechHim Solutions is simple yet bold: provide businesses with exceptional, clean, and uncompromising technology. Whether you are in Shimla, Dharamshala, Chandigarh, or anywhere across the globe, we build software solutions that win."
              </blockquote>
              <div className="mt-6 font-display font-bold text-primary">
                — Harish Parihar, CEO & Founder
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default HarishParihar;

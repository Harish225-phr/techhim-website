import Navbar from "@/components/Navbar";
import { useMeta } from "@/hooks/use-meta";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { motion } from "framer-motion";
import { 
  PhoneCall, 
  DollarSign, 
  Flame, 
  Droplets, 
  Wrench, 
  Zap, 
  Bug, 
  Home, 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles,
  Award,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const PayPerCall = () => {
  useMeta(
    "High-Payout Pay Per Call Network USA | Plumbing, HVAC, Water Damage, Mold & Pest Control - TechHim",
    "TechHim Solutions operates a premier high-payout Pay Per Call network in the USA. Top converting inbound calls and leads for Plumbing, Electrician, Water Damage Restoration, Mold Remediation, HVAC, Roofing & Pest Control."
  );

  const verticals = [
    {
      title: "Plumbing Services",
      icon: Wrench,
      payout: "$45 - $120+ / Call",
      desc: "Emergency plumbing, drain cleaning, pipe leaks, water heater installations across top US metros with high conversion rates.",
      highlights: ["High intent emergency calls", "Strict buffer times", "Real-time call routing"]
    },
    {
      title: "HVAC (Heating & AC)",
      icon: Flame,
      payout: "$60 - $180+ / Call",
      desc: "High-ticket residential and commercial HVAC repairs, AC installation, heating tune-ups, and furnace emergency calls.",
      highlights: ["Peak seasonal demand", "Massive EPCs", "Top tier buyers"]
    },
    {
      title: "Water Damage Restoration",
      icon: Droplets,
      payout: "$150 - $450+ / Call",
      desc: "Top-paying insurance-backed emergency water extraction, flood cleanup, burst pipes, and structural drying calls.",
      highlights: ["Highest industry payouts", "24/7 direct buyer routing", "Immediate connection"]
    },
    {
      title: "Mold Remediation",
      icon: Home,
      payout: "$80 - $250+ / Call",
      desc: "Mold inspection, toxic black mold removal, air quality testing, and home decontamination leads nationwide.",
      highlights: ["High ticket contract size", "Clean qualified calls", "Verified buyer network"]
    },
    {
      title: "Electrician Services",
      icon: Zap,
      payout: "$40 - $110+ / Call",
      desc: "Licensed electricians for circuit breaker repairs, residential wiring, panel upgrades, and lighting installations.",
      highlights: ["Steady all-year demand", "Commercial & residential", "Fast ping-post or live transfer"]
    },
    {
      title: "Pest Control & Extermination",
      icon: Bug,
      payout: "$35 - $95+ / Call",
      desc: "Termite control, bed bug treatments, rodent extermination, and general insect prevention for homeowners.",
      highlights: ["Recurring service value", "Strong localized campaigns", "Competitive payout tiers"]
    }
  ];

  const networkBenefits = [
    {
      icon: DollarSign,
      title: "Industry-Leading High Payouts",
      desc: "We work directly with tier-1 national buyers and service contractors in the United States, giving our publishers and affiliates the highest payout rates in the market."
    },
    {
      icon: TrendingUp,
      title: "High EPCs & Converting Funnels",
      desc: "Battle-tested landing pages, optimized Google Ads call-only assets, and targeted Bing/Facebook funnels designed for maximum call duration."
    },
    {
      icon: ShieldCheck,
      title: "Zero Scrub & Transparent Reporting",
      desc: "Track every call live with full analytics, call recordings, durations, IVR drop-offs, and instant payouts via Wire / USDT / PayPal / ACH."
    },
    {
      icon: Award,
      title: "Dedicated Affiliate & Buyer Support",
      desc: "Direct guidance and routing setup led by Harish Parihar and our media buying & Pay Per Call specialist team."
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
                USA Inbound Pay Per Call Network & Lead Generation
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-[1.15] md:text-6xl text-foreground">
                High-Payout <span className="gradient-text">Pay Per Call</span> Network (USA)
              </h1>
              <p className="mt-6 text-base md:text-xl text-muted-foreground leading-relaxed">
                TechHim Solutions delivers high-converting inbound calls and top-tier payouts across the United States. Specializing in high-intent home services: <strong>Plumbing, Electrician, Water Damage, Mold, HVAC, and Pest Control</strong>.
              </p>

              <div className="mt-8 flex flex-wrap gap-4 justify-center">
                <a
                  href="mailto:harish@techhim.online?subject=Pay%20Per%20Call%20Network%20Inquiry"
                  className="gradient-btn flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold"
                >
                  Join as Publisher / Buyer <ArrowRight size={16} />
                </a>
                <Link
                  to="/contact"
                  className="glass-card glass-card-hover rounded-xl px-8 py-4 text-sm font-semibold text-foreground border border-border"
                >
                  Schedule a Call
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Verticals Section */}
        <section className="section-padding bg-card/40 border-y border-border/50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Top Performing Verticals</span>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-5xl">
                Our Core <span className="gradient-text">USA Home Service Niches</span>
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
                We generate and route 100% human-verified, live-transfer, and search-driven inbound calls with unmatched payouts.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {verticals.map((vert, idx) => {
                const Icon = vert.icon;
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
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-bold">
                          {vert.payout}
                        </span>
                      </div>
                      <h3 className="mb-2 font-display text-xl font-bold text-foreground">{vert.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground mb-4">{vert.desc}</p>
                      
                      <ul className="space-y-2 border-t border-border/40 pt-4">
                        {vert.highlights.map((h, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-foreground/90">
                            <CheckCircle2 size={14} className="text-primary shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-border/40">
                      <a
                        href="mailto:harish@techhim.online?subject=Pay%20Per%20Call%20-%20"
                        className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
                      >
                        Run Campaigns in this Niche <ArrowRight size={12} />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Our Network */}
        <section className="section-padding">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Unmatched Advantage</span>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-5xl">
                Why Media Buyers & Advertisers <span className="gradient-text">Trust TechHim</span>
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {networkBenefits.map((b, i) => {
                const Icon = b.icon;
                return (
                  <div key={i} className="glass-card glow-border rounded-2xl p-8 flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground mb-2">{b.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="section-padding bg-card/30 border-y border-border/50">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h2 className="font-display text-3xl font-bold md:text-4xl text-foreground mb-12">
              How Our <span className="gradient-text">Pay Per Call System</span> Operates
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="glass-card glow-border rounded-2xl p-6 text-center">
                <div className="w-10 h-10 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center mx-auto mb-4">1</div>
                <h3 className="font-bold text-foreground mb-2">High-Intent Traffic</h3>
                <p className="text-sm text-muted-foreground">Inbound consumers search for immediate home repairs on Google, Bing, and social channels.</p>
              </div>

              <div className="glass-card glow-border rounded-2xl p-6 text-center">
                <div className="w-10 h-10 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center mx-auto mb-4">2</div>
                <h3 className="font-bold text-foreground mb-2">Instant IVR & Routing</h3>
                <p className="text-sm text-muted-foreground">Calls pass spam filters and geographic validation, instantly routed to direct USA local contractors.</p>
              </div>

              <div className="glass-card glow-border rounded-2xl p-6 text-center">
                <div className="w-10 h-10 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center mx-auto mb-4">3</div>
                <h3 className="font-bold text-foreground mb-2">Fast High Payout</h3>
                <p className="text-sm text-muted-foreground">Once buffer time is satisfied (typically 60-120 seconds), top payout is credited seamlessly.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Connect Box */}
        <section className="section-padding">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="glass-card glow-border rounded-3xl p-8 md:p-12 text-center">
              <PhoneCall className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="font-display text-3xl font-bold text-foreground">
                Looking to Buy or Sell USA Pay Per Call Traffic?
              </h2>
              <p className="mt-3 text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
                Whether you have inbound call volume or need high-converting exclusive calls for your USA service business, Harish Parihar and the TechHim team provide direct access.
              </p>
              <div className="mt-8">
                <a
                  href="mailto:harish@techhim.online?subject=Pay%20Per%20Call%20Partnership"
                  className="gradient-btn inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold"
                >
                  Email Harish: harish@techhim.online
                </a>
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

export default PayPerCall;

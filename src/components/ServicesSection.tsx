import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Globe, Code as Code2, Building2, Cog, FileSpreadsheet, ChartBar as BarChart3, LayoutGrid as Layout, Search, Wrench, Gauge } from "lucide-react";

const serviceCategories = [
  {
    title: "Web Development",
    services: [
      { icon: Code2, name: "React Websites", desc: "Modern, fast single-page applications built with React." },
      { icon: Building2, name: "Business Websites", desc: "Professional corporate websites that drive results." },
      { icon: Globe, name: "Custom Software", desc: "Tailored solutions designed for your unique needs." },
    ],
  },
  {
    title: "Automation Solutions",
    services: [
      { icon: Cog, name: "Google Script Automation", desc: "Automate repetitive tasks with Google Apps Script." },
      { icon: Layout, name: "Dashboard Systems", desc: "Real-time data dashboards for smarter decisions." },
      { icon: FileSpreadsheet, name: "MIS Systems", desc: "Management information systems for business insights." },
    ],
  },
  {
    title: "Digital Services",
    services: [
      { icon: Search, name: "SEO Optimization", desc: "Boost your search rankings and online visibility." },
      { icon: Wrench, name: "Website Maintenance", desc: "Ongoing support to keep your site running smooth." },
      { icon: Gauge, name: "Performance Optimization", desc: "Speed up your website for the best user experience." },
    ],
  },
];

interface ServicesSectionProps {
  showAll?: boolean;
}

const ServicesSection = ({ showAll = false }: ServicesSectionProps) => {
  const categories = showAll ? serviceCategories : serviceCategories.slice(0, 2);

  return (
    <section className="section-padding relative overflow-hidden" id="services">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 h-64 w-64 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/5 blur-[140px]" />

      <div className="container relative mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            What We Offer
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl text-balance">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground md:text-base">
            Comprehensive technology solutions designed to accelerate your business growth.
          </p>
        </motion.div>

        {categories.map((cat, ci) => (
          <div key={cat.title} className="mb-14 last:mb-0">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-6 flex items-center gap-3 font-heading text-xl font-bold text-foreground"
            >
              <span className="h-1.5 w-8 rounded-full bg-primary" />
              {cat.title}
            </motion.h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cat.services.map((service, si) => (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: si * 0.1, duration: 0.5 }}
                  className="glass-card glow-border-hover group relative cursor-pointer overflow-hidden rounded-2xl p-7"
                >
                  {/* Gradient hover glow */}
                  <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-accent/10 transition-all duration-300 group-hover:from-primary/25 group-hover:to-accent/20">
                    <service.icon className="h-7 w-7 text-primary transition-transform duration-300 group-hover:scale-110" strokeWidth={1.8} />
                  </div>
                  <h4 className="mb-2 font-display text-lg font-bold text-foreground">
                    {service.name}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Learn more <ArrowUpRight size={14} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}

        {!showAll && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link
              to="/services"
              className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-foreground"
            >
              View All Services <ArrowUpRight size={16} className="text-primary" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;

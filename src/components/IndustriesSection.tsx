import { motion } from "framer-motion";
import {
  Building2, ShoppingCart, GraduationCap, HeartPulse,
  Truck, Landmark, Factory, Leaf, Utensils, Plane,
} from "lucide-react";

const industries = [
  { icon: Building2, name: "Real Estate", desc: "Property management portals, listing websites, and CRM solutions for real estate firms." },
  { icon: ShoppingCart, name: "E-Commerce", desc: "Online stores, inventory management, and payment gateway integrations." },
  { icon: GraduationCap, name: "Education", desc: "LMS platforms, student portals, and edtech solutions for modern learning." },
  { icon: HeartPulse, name: "Healthcare", desc: "Patient management systems, telemedicine apps, and health record digitization." },
  { icon: Truck, name: "Logistics", desc: "Fleet tracking, supply chain management, and warehouse automation systems." },
  { icon: Landmark, name: "Finance & Banking", desc: "Fintech dashboards, payment solutions, and regulatory compliance tools." },
  { icon: Factory, name: "Manufacturing", desc: "Production tracking, quality control dashboards, and IoT integrations." },
  { icon: Leaf, name: "Agriculture", desc: "Farm management tools, crop analytics, and marketplace platforms." },
  { icon: Utensils, name: "Food & Restaurant", desc: "Online ordering, POS systems, and delivery management platforms." },
  { icon: Plane, name: "Travel & Hospitality", desc: "Booking engines, travel portals, and hospitality management solutions." },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, clipPath: "inset(0 100% 0 0)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0% 0 0)",
    transition: { delay: i * 0.07, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const IndustriesSection = () => {
  return (
    <section className="section-padding relative overflow-hidden" id="industries">
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-accent/5 blur-[120px]" />

      <div className="container relative mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            Industries
          </span>
          <h2 className="mb-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl text-balance">
            Industries We <span className="gradient-text">Serve</span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground md:text-base">
            We bring deep domain expertise across diverse industries, delivering solutions that understand your business challenges.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {industries.map((item, i) => (
            <motion.div
              key={item.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="glass-card glow-border-hover group cursor-pointer rounded-2xl p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-all group-hover:bg-primary/20 group-hover:scale-110">
                <item.icon className="h-7 w-7 text-primary" strokeWidth={1.8} />
              </div>
              <h4 className="mb-2 font-display text-sm font-semibold text-foreground">{item.name}</h4>
              <p className="text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;

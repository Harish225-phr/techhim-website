import { motion } from "framer-motion";
import { ShieldCheck, Zap, Clock, HeartHandshake, Code as Code2, Headphones, TrendingUp, Users } from "lucide-react";

const reasons = [
  { icon: ShieldCheck, title: "Reliable & Secure", desc: "We build secure, production-grade applications with industry best practices." },
  { icon: Zap, title: "Fast Delivery", desc: "Quick turnaround without compromising quality. Your project, delivered on time." },
  { icon: Clock, title: "24/7 Availability", desc: "Round the clock support so you never feel stuck. We're always here for you." },
  { icon: HeartHandshake, title: "Client First", desc: "Your success is our priority. We work as your technology partner, not just a vendor." },
  { icon: Code2, title: "Clean Code", desc: "Maintainable, scalable code written with modern frameworks and best standards." },
  { icon: Headphones, title: "Dedicated Support", desc: "Post-delivery support and maintenance to keep everything running smoothly." },
  { icon: TrendingUp, title: "Growth Focused", desc: "Solutions designed to scale with your business as it grows and evolves." },
  { icon: Users, title: "Collaborative", desc: "Transparent communication and regular updates throughout the project lifecycle." },
];

const cardVariants = {
  hidden: { opacity: 0, x: -60, rotate: -2 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const WhyChooseUs = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-accent/5 blur-[120px]" />

      <div className="container relative mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            Why Us
          </span>
          <h2 className="mb-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl text-balance">
            Why Choose <span className="gradient-text">TechHim Solutions</span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground md:text-base">
            We combine cutting-edge technology with deep business understanding to deliver solutions that truly make a difference.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="glass-card glow-border-hover group relative overflow-hidden rounded-2xl p-6"
            >
              {/* Hover glow */}
              <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                <item.icon className="h-6 w-6 text-primary" strokeWidth={1.8} />
              </div>
              <h4 className="relative mb-2 font-display text-base font-bold text-foreground">{item.title}</h4>
              <p className="relative text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

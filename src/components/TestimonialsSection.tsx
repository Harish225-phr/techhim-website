import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  { name: "Rajesh Kumar", role: "Startup Founder", text: "TechHim Solutions built an amazing website for my startup. The quality and speed of delivery exceeded my expectations. Highly recommended!" },
  { name: "Priya Sharma", role: "Business Owner", text: "The automation system they built for us saved hours of daily work. Professional team and excellent communication throughout the project." },
  { name: "Amit Verma", role: "Marketing Manager", text: "Our website's SEO rankings improved significantly after TechHim optimized it. The performance boost was noticeable immediately." },
  { name: "Sneha Patel", role: "E-commerce Owner", text: "From dashboard to MIS systems, TechHim Solutions delivered everything on time. Great value for money and fantastic support." },
  { name: "Vikram Singh", role: "CEO, LogiTrack", text: "Their real-time dashboard transformed how we track shipments. The team understood our needs and delivered beyond expectations." },
  { name: "Anjali Gupta", role: "Product Manager", text: "Smooth collaboration from start to finish. The LMS platform they built is intuitive and our students love it." },
];

const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Marquee scrolls based on scroll position
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-60%", "0%"]);

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/5 blur-[120px]" />

      <div className="container relative mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            Testimonials
          </span>
          <h2 className="mb-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl text-balance">
            What Clients <span className="gradient-text">Say</span>
          </h2>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground md:text-base">
            Don't just take our word for it — hear from the businesses we've helped grow.
          </p>
        </motion.div>
      </div>

      {/* Scroll-driven marquee rows */}
      <div className="relative space-y-6">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-background to-transparent" />

        {/* Row 1 */}
        <motion.div style={{ x: x1 }} className="flex gap-6">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={`r1-${i}`}
              className="glass-card glow-border-hover group w-[340px] shrink-0 rounded-2xl p-6 md:w-[420px]"
            >
              <Quote className="mb-3 h-6 w-6 text-primary/50" />
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground italic">"{t.text}"</p>
              <div>
                <p className="font-display text-sm font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-primary">{t.role}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Row 2 — reverse direction */}
        <motion.div style={{ x: x2 }} className="flex gap-6">
          {[...testimonials.slice().reverse(), ...testimonials.slice().reverse()].map((t, i) => (
            <div
              key={`r2-${i}`}
              className="glass-card glow-border-hover group w-[340px] shrink-0 rounded-2xl p-6 md:w-[420px]"
            >
              <Quote className="mb-3 h-6 w-6 text-primary/50" />
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground italic">"{t.text}"</p>
              <div>
                <p className="font-display text-sm font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-primary">{t.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

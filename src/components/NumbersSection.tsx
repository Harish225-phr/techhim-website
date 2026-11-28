import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const numbers = [
  { value: 500, suffix: "K+", label: "Lines of Code Written" },
  { value: 99, suffix: "%", label: "Client Satisfaction Rate" },
  { value: 15, suffix: "+", label: "Technologies Mastered" },
  { value: 30, suffix: "+", label: "Industries Served" },
  { value: 100, suffix: "%", label: "On-Time Delivery" },
  { value: 3, suffix: "x", label: "Avg. ROI for Clients" },
];

const AnimatedNumber = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const NumbersSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.8, 0.3]);

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden">
      {/* Parallax glow */}
      <motion.div
        style={{ y: bgY, opacity: glowOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-accent/10"
      />
      <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[140px]" />

      <div className="container relative mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            By The Numbers
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            Impact in <span className="gradient-text">Numbers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {numbers.map((num, i) => (
            <motion.div
              key={num.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const }}
              className="group text-center"
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <p className="relative font-display text-4xl font-extrabold text-primary transition-transform duration-300 group-hover:scale-110 md:text-5xl">
                  <AnimatedNumber target={num.value} suffix={num.suffix} />
                </p>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{num.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NumbersSection;

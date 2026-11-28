import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { FolderKanban, Users, Clock, Headphones } from "lucide-react";

const stats = [
  { icon: FolderKanban, value: 50, suffix: "+", label: "Projects Completed" },
  { icon: Users, value: 20, suffix: "+", label: "Happy Clients" },
  { icon: Clock, value: 2, suffix: "+", label: "Years Experience" },
  { icon: Headphones, value: 24, suffix: "/7", label: "Support" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const StatsSection = () => {
  return (
    <section className="relative py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/40 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card/60 md:p-8"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative mb-4 flex justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:bg-primary/15 group-hover:scale-110">
                  <stat.icon className="h-7 w-7 text-primary" strokeWidth={1.8} />
                </div>
              </div>
              <span className="relative block font-display text-3xl font-extrabold text-foreground md:text-4xl">
                <Counter target={stat.value} suffix={stat.suffix} />
              </span>
              <span className="relative mt-1 block text-xs font-medium text-muted-foreground md:text-sm">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

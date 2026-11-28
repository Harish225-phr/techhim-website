import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageSquare, Lightbulb, Code as Code2, Rocket, Settings, Headphones } from "lucide-react";

const steps = [
  { icon: MessageSquare, title: "Discussion", desc: "We understand your requirements and business goals through detailed consultation." },
  { icon: Lightbulb, title: "Planning", desc: "We create a clear roadmap, wireframes, and technical architecture for your project." },
  { icon: Code2, title: "Development", desc: "Our team builds your solution using clean code and modern frameworks." },
  { icon: Settings, title: "Testing", desc: "Rigorous testing ensures everything works flawlessly across all devices." },
  { icon: Rocket, title: "Launch", desc: "We deploy your solution and make sure everything goes live smoothly." },
  { icon: Headphones, title: "Support", desc: "Ongoing maintenance and support to keep your solution running at peak performance." },
];

const ProcessSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <div className="container relative mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            How We Work
          </span>
          <h2 className="mb-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl text-balance">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground md:text-base">
            A proven, structured approach that delivers results every time.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Scroll-driven vertical line */}
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border/50" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-1/2 top-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary via-accent to-primary"
          >
            <div className="absolute inset-0 blur-sm bg-primary/30" />
          </motion.div>

          <div className="space-y-12 md:space-y-16">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as const }}
                className={`relative flex items-center gap-6 md:gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Card */}
                <div className="glass-card glow-border-hover group flex-1 rounded-2xl p-6 md:p-8">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                    <step.icon className="h-7 w-7 text-primary" strokeWidth={1.8} />
                  </div>
                  <h4 className="mb-2 font-display text-lg font-bold text-foreground">{step.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                </div>

                {/* Center node */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary/40 bg-background">
                  <span className="font-display text-sm font-bold text-primary">{i + 1}</span>
                  <div className="absolute inset-0 rounded-full bg-primary/20 blur-md -z-10" />
                </div>

                {/* Spacer for layout balance */}
                <div className="hidden flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Code as Code2, Globe, Cpu, Zap, Sparkles } from "lucide-react";

const logoImg = "/image.png";

const floatingIcons = [
  { Icon: Code2, className: "top-[18%] left-[8%]", delay: 0 },
  { Icon: Globe, className: "top-[14%] right-[12%]", delay: 0.2 },
  { Icon: Cpu, className: "bottom-[28%] left-[6%]", delay: 0.4 },
  { Icon: Zap, className: "bottom-[18%] right-[8%]", delay: 0.6 },
];

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax — content drifts up and fades as you scroll
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.85]);

  // Logo gets clipped / cut away faster
  const logoY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-120%"]);
  const logoOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Background moves slower (parallax depth)
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  // Icons drift at different speeds
  const iconsY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax background layer */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 grid-bg-fade opacity-60" />
      </motion.div>

      {/* Animated glow orbs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-accent/10 blur-[140px]"
      />

      {/* Floating tech icons with parallax */}
      <motion.div style={{ y: iconsY }} className="absolute inset-0 pointer-events-none">
        {floatingIcons.map(({ Icon, className, delay }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.12, scale: 1 }}
            transition={{ delay, duration: 1.2 }}
            className={`absolute hidden md:block ${className}`}
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon size={56} className="text-primary" strokeWidth={1.2} />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      {/* Parallax content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="container relative mx-auto px-4 pt-28 pb-16 md:px-8"
      >
        <div className="mx-auto max-w-4xl text-center">
          {/* Logo — clips away on scroll */}
          <motion.div
            style={{ y: logoY, opacity: logoOpacity }}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl" />
              <img src={logoImg} alt="TechHim Solutions" className="relative h-28 w-auto md:h-36" />
            </div>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 flex justify-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2 text-xs font-medium text-primary backdrop-blur-md">
              <Sparkles size={14} />
              Welcome to TechHim Solutions
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-balance md:text-6xl lg:text-7xl"
          >
            Building Digital Future{" "}
            <span className="gradient-text">With Innovation</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            TechHim Solutions provides modern web development, software solutions,
            automation systems and digital services for growing businesses.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Link
              to="/contact"
              className="gradient-btn flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold"
            >
              Get Started <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="glass-card glass-card-hover flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold text-foreground"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator — fades out on scroll */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-muted-foreground/30 p-1.5"
        >
          <div className="h-2 w-1 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

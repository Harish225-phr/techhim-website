import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Mail } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card glow-border relative overflow-hidden rounded-3xl p-10 text-center md:p-20"
        >
          {/* Animated background orbs */}
          <motion.div
            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 left-1/4 h-60 w-60 rounded-full bg-primary/15 blur-[100px]"
          />
          <motion.div
            animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-20 right-1/4 h-60 w-60 rounded-full bg-accent/15 blur-[100px]"
          />

          {/* Grid overlay */}
          <div className="absolute inset-0 grid-bg-fade opacity-30" />

          {/* Top shine line */}
          <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="mb-5 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-xs font-semibold text-primary backdrop-blur-md">
                <Sparkles size={14} />
                Let's Work Together
              </span>
            </div>

            <h2 className="mb-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl lg:text-6xl">
              Ready to Build Your{" "}
              <span className="gradient-text">Digital Future</span>?
            </h2>

            <p className="mx-auto mb-10 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Let's discuss how TechHim Solutions can transform your business with
              powerful, modern technology solutions tailored to your needs.
            </p>

            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                to="/contact"
                className="gradient-btn flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold"
              >
                Start Your Project <ArrowRight size={16} />
              </Link>
              <a
                href="mailto:tech.himtech@gmail.com"
                className="glass-card glass-card-hover flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold text-foreground"
              >
                <Mail size={16} className="text-primary" />
                Email Us
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

import { motion } from "framer-motion";
import { Award, Star, Target, Gem, Shield, Sparkles } from "lucide-react";

const achievements = [
  { icon: Award, year: "2024", title: "Top Web Agency", desc: "Recognized as a leading web development agency for innovative digital solutions." },
  { icon: Star, year: "2024", title: "5-Star Client Rating", desc: "Maintained a perfect 5-star rating across 50+ client projects." },
  { icon: Target, year: "2025", title: "100% On-Time Delivery", desc: "Every single project delivered within the agreed timeline — zero delays." },
  { icon: Gem, year: "2025", title: "Premium Partner", desc: "Became a certified premium partner for Google Workspace solutions." },
  { icon: Shield, year: "2025", title: "Security Excellence", desc: "Achieved security compliance standards for all client data handling." },
  { icon: Sparkles, year: "2026", title: "Innovation Award", desc: "Awarded for pioneering automation solutions in the Indian market." },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, rotateX: -15 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const AchievementsSection = () => {
  return (
    <section className="section-padding relative overflow-hidden" style={{ perspective: "1000px" }}>
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-primary/5 blur-[120px]" />

      <div className="container relative mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            Achievements
          </span>
          <h2 className="mb-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl text-balance">
            Awards & <span className="gradient-text">Milestones</span>
          </h2>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground md:text-base">
            Milestones that define our journey and commitment to excellence.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -8, scale: 1.03, rotateY: 5 }}
              className="glass-card glow-border-hover group relative overflow-hidden rounded-2xl p-6"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Hover glow */}
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/5 transition-all duration-500 group-hover:bg-primary/15 group-hover:scale-150" />
              {/* Shine line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <span className="relative mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {item.year}
              </span>
              <div className="relative mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                <item.icon className="h-6 w-6 text-primary" strokeWidth={1.8} />
              </div>
              <h4 className="relative mb-2 font-display text-base font-semibold text-foreground">{item.title}</h4>
              <p className="relative text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;

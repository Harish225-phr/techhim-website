import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-1 origin-left"
    >
      <div className="h-full w-full bg-gradient-to-r from-primary via-accent to-primary" style={{ boxShadow: "0 0 12px hsl(160 84% 45% / 0.6)" }} />
    </motion.div>
  );
};

export default ScrollProgressBar;

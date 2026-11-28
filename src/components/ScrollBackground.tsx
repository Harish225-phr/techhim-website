import { motion, useScroll, useTransform } from "framer-motion";

const ScrollBackground = () => {
  const { scrollYProgress } = useScroll();

  const orb1X = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const orb1Y = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const orb1Scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.3, 0.9]);

  const orb2X = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const orb2Scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 1.4]);

  const orb3X = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const orb3Y = useTransform(scrollYProgress, [0, 1], ["10%", "50%"]);

  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Moving grid */}
      <motion.div
        style={{ y: gridY }}
        className="absolute inset-0 grid-bg opacity-40"
      />

      {/* Orb 1 — primary */}
      <motion.div
        style={{ x: orb1X, y: orb1Y, scale: orb1Scale }}
        className="absolute top-[10%] left-[15%] h-[400px] w-[400px] rounded-full bg-primary/8 blur-[120px]"
      />

      {/* Orb 2 — accent */}
      <motion.div
        style={{ x: orb2X, y: orb2Y, scale: orb2Scale }}
        className="absolute top-[40%] right-[10%] h-[500px] w-[500px] rounded-full bg-accent/6 blur-[140px]"
      />

      {/* Orb 3 — subtle blue */}
      <motion.div
        style={{ x: orb3X, y: orb3Y }}
        className="absolute bottom-[10%] left-[30%] h-[350px] w-[350px] rounded-full bg-sky-500/4 blur-[100px]"
      />
    </div>
  );
};

export default ScrollBackground;

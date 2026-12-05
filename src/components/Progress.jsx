import { motion, useScroll, useSpring } from "motion/react";

// Thin amber bar at the top that fills as you scroll.
export default function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}

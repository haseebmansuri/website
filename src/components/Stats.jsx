import { useEffect, useRef, useState } from "react";
import { animate, useMotionValueEvent, useScroll } from "motion/react";
import { stats } from "../content.js";

// Counts up from 0 the first time its top passes 60% of the way down the screen.
// Driven by scroll position rather than IntersectionObserver so it also fires in
// embedded browsers where observers are unreliable.
function Count({ to, decimals = 0, prefix = "" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [value, setValue] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.6"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v >= 1) setInView(true);
  });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setValue,
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toFixed(decimals)}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="stats wrap" aria-label="At a glance">
      {stats.map((item) => (
        <div className="stats__item" key={item.label}>
          <p className="stats__num">
            {item.text ? item.text : <Count to={item.to} decimals={item.decimals} prefix={item.prefix} />}
          </p>
          <p className="stats__label">{item.label}</p>
        </div>
      ))}
    </section>
  );
}

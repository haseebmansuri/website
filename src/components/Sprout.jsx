import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// The site's signature: click anywhere and a bamboo shoot grows from that spot,
// a nod to the bamboo and hidden-woods calm that guests mention most about the cafe.
// Links, buttons, tabs and menu rows are left alone so they behave normally.

const LIFETIME = 3200;
const MAX_AT_ONCE = 10;
const SKIP = "a, button, input, textarea, select, iframe, [role='tab'], .dish, .nav__sheet";

function Shoot({ x, y, scale, tilt }) {
  return (
    <motion.svg
      className="sprout"
      width="44"
      height="130"
      viewBox="0 0 44 130"
      style={{ left: x, top: y, scale, rotate: tilt, originX: 0.5, originY: 1 }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -14, transition: { duration: 0.9, ease: "easeOut" } }}
      aria-hidden="true"
    >
      <motion.path
        d="M22 128 L22 14"
        stroke="#8fc27a"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />
      {[100, 72, 44].map((ny, i) => (
        <motion.path
          key={ny}
          d={`M18 ${ny} L26 ${ny}`}
          stroke="#4f7d45"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 + i * 0.18 }}
        />
      ))}
      <motion.path
        d="M22 46 Q42 38 40 22 Q24 28 22 46 Z"
        fill="#6fae63"
        style={{ originX: "22px", originY: "46px" }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7, type: "spring", stiffness: 160, damping: 12 }}
      />
      <motion.path
        d="M22 72 Q2 64 4 48 Q20 54 22 72 Z"
        fill="#7fc070"
        style={{ originX: "22px", originY: "72px" }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.85, type: "spring", stiffness: 160, damping: 12 }}
      />
      <motion.path
        d="M22 20 Q34 8 32 0 Q22 6 22 20 Z"
        fill="#9ad28a"
        style={{ originX: "22px", originY: "20px" }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 160, damping: 12 }}
      />
    </motion.svg>
  );
}

export default function Sprout() {
  const [shoots, setShoots] = useState([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onClick = (event) => {
      if (event.target.closest?.(SKIP)) return;
      const id = nextId.current++;
      const shoot = {
        id,
        x: event.clientX - 22,
        y: event.clientY - 130,
        scale: 0.7 + Math.random() * 0.7,
        tilt: (Math.random() - 0.5) * 12,
      };
      setShoots((list) => [...list.slice(-(MAX_AT_ONCE - 1)), shoot]);
      setTimeout(() => setShoots((list) => list.filter((s) => s.id !== id)), LIFETIME);
    };

    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="sprouts" aria-hidden="true">
      <AnimatePresence>
        {shoots.map((s) => (
          <Shoot key={s.id} {...s} />
        ))}
      </AnimatePresence>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { site } from "../content.js";
import { scrollToId } from "../smooth.js";
import Mosaic from "./Mosaic.jsx";
import HeroPhoto from "../three/HeroPhoto.jsx";
import { hasWebGL } from "../three/textures.js";
import { useNear } from "../three/useNear.js";
import Magnetic from "./Magnetic.jsx";

const letterVariants = {
  hidden: { y: "110%" },
  show: (i) => ({
    y: "0%",
    transition: { delay: 0.25 + i * 0.045, duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  }),
};

function Word({ text, offset = 0 }) {
  return (
    <span className="hero__word" aria-hidden="true">
      {text.split("").map((char, i) => (
        <span className="hero__mask" key={i}>
          <motion.span className="hero__letter" variants={letterVariants} custom={i + offset}>
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// Optional background clip. Put a short looping, muted video at public/video/hero.mp4
// (for example one generated from the cafe's own photo in an AI video tool) and it fades in
// behind the dome. With no file, nothing changes.
function HeroVideo() {
  const [state, setState] = useState("loading"); // loading | ready | missing
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || state === "missing") return null;
  return (
    <video
      className={`hero__video ${state === "ready" ? "is-ready" : ""}`}
      src={`${import.meta.env.BASE_URL}video/hero.mp4`}
      poster={`${import.meta.env.BASE_URL}video/hero.jpg`}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onLoadedData={() => setState("ready")}
      onError={() => setState("missing")}
    />
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const domeRef = useRef(null);
  const webgl = useMemo(() => hasWebGL(), []);
  const near = useNear(sectionRef);

  // The lantern follows the pointer; when nobody is touching it, it drifts on its own.
  useEffect(() => {
    const dome = domeRef.current;
    const section = sectionRef.current;
    if (!dome || !section) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let targetX = 0.5;
    let targetY = 0.55;
    let x = targetX;
    let y = targetY;
    let lastPointer = -Infinity;
    let frame = 0;

    const onPointer = (event) => {
      const rect = dome.getBoundingClientRect();
      targetX = (event.clientX - rect.left) / rect.width;
      targetY = (event.clientY - rect.top) / rect.height;
      lastPointer = performance.now();
    };
    section.addEventListener("pointermove", onPointer);
    section.addEventListener("pointerdown", onPointer);

    const tick = (now) => {
      if (!reduce && now - lastPointer > 2200) {
        targetX = 0.5 + Math.sin(now / 2600) * 0.3;
        targetY = 0.55 + Math.cos(now / 3400) * 0.22;
      }
      x += (targetX - x) * 0.07;
      y += (targetY - y) * 0.07;
      dome.style.setProperty("--lx", `${(x * 100).toFixed(2)}%`);
      dome.style.setProperty("--ly", `${(y * 100).toFixed(2)}%`);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onPointer);
      section.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <section className="hero" id="top" ref={sectionRef} tabIndex={-1}>
      <HeroVideo />

      {webgl ? (
        <div className="hero__scene">
          <HeroPhoto active={near} />
          <div className="hero__veil" />
        </div>
      ) : (
        <motion.div
          className="hero__dome"
          ref={domeRef}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <Mosaic seed={3} cell={46} />
          <div className="hero__dark" />
          <div className="hero__glow" />
        </motion.div>
      )}

      {/* the cafe's orange brush circle, drawn in on load */}
      <svg className="hero__enso" viewBox="0 0 200 200" aria-hidden="true">
        <motion.path
          d="M 86 21 A 80 80 0 1 1 49 39"
          fill="none"
          stroke="#ff6a45"
          strokeWidth="9"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 2.4, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>

      <motion.div className="hero__copy" initial="hidden" animate="show">
        <h1 aria-label={site.name}>
          <Word text="Zen" />
          <Word text="Cafe" offset={3} />
        </h1>
        <motion.p
          className="hero__lede"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8 }}
        >
          {site.tagline} Coffee and cake under the trees in {site.area}.
        </motion.p>
        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          <Magnetic>
            <button className="btn btn--lamp" onClick={() => scrollToId("menu")}>
              See what to order
            </button>
          </Magnetic>
          <Magnetic>
            <button className="btn btn--ghost" onClick={() => scrollToId("visit")}>
              Plan your visit
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>

      <p className="hero__hint">Move your mouse to look around. Click anywhere to grow bamboo.</p>
    </section>
  );
}

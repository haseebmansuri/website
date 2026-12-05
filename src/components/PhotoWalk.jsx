import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { TABLE_PHOTO_AR, WALK_BOUNDS, tables, walkScenes, worldChapters } from "../content.js";
import { scrollToId } from "../smooth.js";
import { chime, setPlace } from "../ambient.js";
import DepthStage from "../three/DepthStage.jsx";
import { hasWebGL } from "../three/textures.js";
import { useNear, usePointer } from "../three/useNear.js";

const BASE = import.meta.env.BASE_URL;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const smooth01 = (t) => easeInOut(clamp(t));
// photo points are written top-down (y from the top); textures are bottom-up
const tv = ([x, y]) => [x, 1 - y];
const WINDOW = 0.025;

function Chapter({ from, to, text, progress }) {
  const opacity = useTransform(progress, [from, from + 0.04, to - 0.04, to], [0, 1, 1, 0]);
  const y = useTransform(progress, [from, from + 0.04, to - 0.04, to], [36, 0, 0, -36]);
  return (
    <motion.h2 className="scene__line" style={{ opacity, y }}>
      {text}
    </motion.h2>
  );
}

// The walk, built from real photos: the garden, down to the door, through the painted cave and
// up into the cafe. Scroll moves the camera; at the end you pick a table and sit.
export default function PhotoWalk() {
  const ref = useRef(null);
  const stickRef = useRef(null);
  const fadeRef = useRef(null);
  const progress = useRef(0);
  const smooth = useRef(0);
  const sit = useRef(0);
  const selRef = useRef(null);
  const lastSitFoc = useRef([0.5, 0.5]);
  const placeRef = useRef(-1);
  const pointerRef = usePointer();
  const near = useNear(ref);
  const [selected, setSelected] = useState(null);
  const [canPick, setCanPick] = useState(false);
  const [box, setBox] = useState({ w: 1, h: 1 });

  const scenes = useMemo(
    () => walkScenes.map((s) => ({ photo: `${BASE}photos/${s.photo}`, depth: `${BASE}depth/${s.depth}` })),
    []
  );

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
    const ready = v > 0.8;
    setCanPick((prev) => (prev === ready ? prev : ready));
    if (v < 0.74 && selRef.current !== null) {
      selRef.current = null;
      setSelected(null);
    }
  });

  useEffect(() => {
    const el = stickRef.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const obs = new ResizeObserver(measure);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const getState = useCallback(
    (t, dt) => {
      smooth.current += (progress.current - smooth.current) * Math.min(1, dt * 5);
      const p = clamp(smooth.current);

      let a = 0;
      WALK_BOUNDS.forEach((B, j) => {
        if (p >= B.p) a = j + 1;
      });
      let b = a;
      let mix = 0;
      WALK_BOUNDS.forEach((B, j) => {
        if (B.type === "dissolve" && Math.abs(p - B.p) < WINDOW) {
          a = j;
          b = j + 1;
          mix = smooth01((p - (B.p - WINDOW)) / (WINDOW * 2));
        }
      });

      const kOf = (i) => {
        const s = walkScenes[i];
        const l = clamp((p - s.from) / (s.to - s.from));
        return s.k[0] + (s.k[1] - s.k[0]) * easeInOut(l);
      };

      let fade = 0;
      WALK_BOUNDS.forEach((B) => {
        if (B.type === "cut") fade = Math.max(fade, 1 - Math.abs(p - B.p) / WINDOW);
      });
      if (fadeRef.current) fadeRef.current.style.opacity = String(Math.max(0, fade));

      const shown = mix > 0.5 ? b : a;
      const place = shown <= 1 ? 0 : shown <= 3 ? 1 : 2;
      if (placeRef.current !== place) {
        placeRef.current = place;
        setPlace(place);
      }

      const sel = selRef.current;
      sit.current += ((sel !== null ? 1 : 0) - sit.current) * Math.min(1, dt * 2.2);
      if (sel !== null) lastSitFoc.current = tv(tables[sel].spot);

      const ptr = pointerRef.current;
      return {
        a,
        b,
        mix,
        kA: kOf(a),
        kB: kOf(b),
        focA: tv(walkScenes[a].focus),
        focB: tv(walkScenes[b].focus),
        sit: sit.current,
        sitFoc: lastSitFoc.current,
        shift: [ptr.x * 0.014 + Math.sin(t * 0.5) * 0.003, ptr.y * 0.008 + Math.cos(t * 0.4) * 0.002],
      };
    },
    [pointerRef]
  );

  const pick = useCallback((i) => {
    if (progress.current < 0.8) return;
    selRef.current = i;
    setSelected(i);
    chime();
  }, []);
  const standUp = useCallback(() => {
    selRef.current = null;
    setSelected(null);
  }, []);

  if (!hasWebGL()) return null;

  // where each table sits on screen (the photo is shown "cover" style)
  const ar = box.w / box.h;
  const sc = ar > TABLE_PHOTO_AR ? [1, TABLE_PHOTO_AR / ar] : [ar / TABLE_PHOTO_AR, 1];
  const spotPos = (sp) => ({
    left: `${((sp[0] - 0.5) / sc[0] + 0.5) * 100}%`,
    top: `${((sp[1] - 0.5) / sc[1] + 0.5) * 100}%`,
  });

  return (
    <section className="world" ref={ref} aria-label="A walk through the Gufa to the cafe, where you pick a table">
      <div className="world__stick" ref={stickRef}>
        <DepthStage scenes={scenes} getState={getState} active={near} />
        <div className="scene__veil" />
        <div className="world__fade" ref={fadeRef} />

        {selected === null && worldChapters.map((c) => <Chapter key={c.text} {...c} progress={scrollYProgress} />)}

        {canPick && selected === null && (
          <>
            {tables.map((t, i) => (
              <button
                key={t.name}
                className="spot"
                style={spotPos(t.spot)}
                onClick={() => pick(i)}
                aria-label={`Sit at ${t.name}`}
                data-name={t.name}
              >
                <i />
              </button>
            ))}
            <div className="world__ui" role="group" aria-label="Choose a table">
              <p className="world__hint">Sitting is free. No order needed. Tap a table, or choose one:</p>
              <div className="world__chips">
                {tables.map((t, i) => (
                  <button key={t.name} className="chip" onClick={() => pick(i)}>
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {selected !== null && (
          <div className="world__ui world__seat" role="status">
            <p className="world__seatname">You're at "{tables[selected].name}".</p>
            <p className="world__hint">{tables[selected].note} Sitting is free. No order needed.</p>
            <div className="world__chips">
              <button className="btn btn--lamp" onClick={() => scrollToId("visit")}>
                Plan your visit
              </button>
              <button className="btn btn--ghost" onClick={() => scrollToId("menu")}>
                See the menu (optional)
              </button>
              <button className="btn btn--ghost" onClick={standUp}>
                Choose another table
              </button>
            </div>
          </div>
        )}

        <p className="scene__credit">Scroll to walk in. Real photos, moved with depth. Table spots are illustrative.</p>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";

// True while the element is on or near the screen. Used to pause 3D rendering when off screen.
// Uses scroll position rather than IntersectionObserver so it also works in embedded browsers.
export function useNear(ref, margin = 0.6) {
  const [near, setNear] = useState(true);
  useEffect(() => {
    const check = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      setNear(r.bottom > -h * margin && r.top < h * (1 + margin));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [ref, margin]);
  return near;
}

// Pointer position as -1..1 on both axes, kept in a ref so reading it never re-renders.
export function usePointer() {
  const [ref] = useState(() => ({ current: { x: 0, y: 0 } }));
  useEffect(() => {
    const move = (e) => {
      ref.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      ref.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [ref]);
  return ref;
}

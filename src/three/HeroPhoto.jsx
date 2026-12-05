import { useCallback, useMemo } from "react";
import DepthStage from "./DepthStage.jsx";
import { usePointer } from "./useNear.js";

const BASE = import.meta.env.BASE_URL;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// The hero: a real photo of the Gufa's domes among the trees. The camera pushes in on load, then
// breathes slowly, and the mouse moves it a little, so near branches shift against the far domes.
export default function HeroPhoto({ active = true }) {
  const pointer = usePointer();
  const scenes = useMemo(() => [{ photo: `${BASE}photos/garden.jpg`, depth: `${BASE}depth/garden.png` }], []);
  const focus = useMemo(() => [0.6, 0.45], []);

  const getState = useCallback(
    (t) => {
      const intro = easeOutCubic(clamp(t / 3.8));
      const k = 0.55 * (1 - intro) + 0.16 + 0.06 * Math.sin(t * 0.16);
      const p = pointer.current;
      return {
        a: 0,
        b: 0,
        mix: 0,
        kA: k,
        kB: 0,
        focA: focus,
        focB: focus,
        sit: 0,
        sitFoc: focus,
        align: 0.85,
        shift: [p.x * 0.022 + Math.sin(t * 0.3) * 0.006, p.y * 0.012 + Math.cos(t * 0.25) * 0.004],
      };
    },
    [pointer, focus]
  );

  return <DepthStage scenes={scenes} getState={getState} active={active} />;
}

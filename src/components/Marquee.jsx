import { marquee } from "../content.js";

// Endless ticker. The list is repeated so the loop has no visible seam.
export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((word, i) => (
          <span key={i}>
            {word}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

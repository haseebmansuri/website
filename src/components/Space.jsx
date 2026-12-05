import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { photos } from "../content.js";
import Mosaic from "./Mosaic.jsx";

// Shows public/photos/<file>, drifting slowly against the scroll for depth.
// If the file is missing, falls back to a generated mosaic.
function Photo({ file, title, seed, progress }) {
  const [failed, setFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}photos/${file}`;
  const y = useTransform(progress, [0, 1], ["-7%", "7%"]);
  return (
    <div className="photo">
      {failed ? (
        <Mosaic seed={seed} cell={38} />
      ) : (
        <motion.img
          src={src}
          alt={title}
          loading="lazy"
          style={{ y, scale: 1.18 }}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function Tile({ photo, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const { credit } = photo;
  // Fade and rise as the tile scrolls up from the bottom edge (scroll-driven, so it also works
  // in embedded browsers where IntersectionObserver is unreliable).
  const opacity = useTransform(scrollYProgress, [0, 0.16], [0, 1]);
  const lift = useTransform(scrollYProgress, [0, 0.16], [40, 0]);
  return (
    <motion.figure ref={ref} className={`tile tile--${index + 1}`} style={{ opacity, y: lift }}>
      <Photo {...photo} progress={scrollYProgress} />
      <figcaption>
        <strong>{photo.title}</strong>
        <span>{photo.text}</span>
        {credit && (
          <small>
            Photo: {credit.by} ·{" "}
            <a href={credit.page} target="_blank" rel="noreferrer">
              {credit.license}
            </a>
          </small>
        )}
      </figcaption>
    </motion.figure>
  );
}

export default function Space() {
  return (
    <section className="space" id="space" tabIndex={-1}>
      <div className="wrap">
        <h2>The space</h2>
        <p className="space__lede">
          Step out of the garden and into the Gufa, a cave-shaped gallery built into the ground.
          The cafe is the exhale afterwards.
        </p>
      </div>

      <div className="space__grid">
        {photos.map((photo, i) => (
          <Tile key={photo.file} photo={photo} index={i} />
        ))}
      </div>
    </section>
  );
}

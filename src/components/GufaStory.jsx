import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { gufaStory } from "../content.js";

// The Gufa's history as a film strip: scrolling down slides the panels across.
function Panel({ item, index, progress, count }) {
  // Each photo drifts and slowly zooms while its panel crosses the screen.
  // local: -1 when the panel is one step before centre, 0 when centred, 1 one step after
  const center = index / (count - 1);
  const span = 1 / (count - 1);
  const local = useTransform(progress, (v) => (v - center) / span);
  const drift = useTransform(local, [-1, 0, 1], ["8%", "0%", "-8%"]);
  const textY = useTransform(local, [-0.6, 0, 0.6], [40, 0, -40]);
  const textOpacity = useTransform(local, [-0.55, -0.15, 0.15, 0.55], [0, 1, 1, 0]);
  return (
    <article className="gpanel">
      <div className="gpanel__photo">
        <motion.img
          src={`${import.meta.env.BASE_URL}photos/${item.file}`}
          alt={item.title}
          loading="lazy"
          style={{ x: drift, scale: 1.2 }}
        />
        <small className="gpanel__credit">
          Photo: {item.credit.by} ·{" "}
          <a href={item.credit.page} target="_blank" rel="noreferrer">
            {item.credit.license}
          </a>
        </small>
      </div>
      <motion.div className="gpanel__text" style={{ y: textY, opacity: textOpacity }}>
        <span className="gpanel__num">{String(index + 1).padStart(2, "0")}</span>
        <p className="gpanel__kicker">{item.kicker}</p>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </motion.div>
    </article>
  );
}

export default function GufaStory() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const count = gufaStory.length;
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `${-(count - 1) * 100}vw`]);
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="gstory" ref={ref} style={{ height: `${count * 90}vh` }} aria-label="How the Gufa was made">
      <div className="gstory__stick">
        <p className="gstory__label">The story of the cave</p>
        <motion.div className="gstory__track" style={{ x, width: `${count * 100}vw` }}>
          {gufaStory.map((item, i) => (
            <Panel key={item.file} item={item} index={i} progress={scrollYProgress} count={count} />
          ))}
        </motion.div>
        <div className="gstory__bar" aria-hidden="true">
          <motion.span style={{ scaleX: fill }} />
        </div>
      </div>
    </section>
  );
}

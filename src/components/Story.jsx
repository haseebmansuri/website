import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { story, facts } from "../content.js";

// Each word fades from dim to full as the scroll passes through its slice of the sentence.
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="story__word">
      {children}{" "}
    </motion.span>
  );
}

export default function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });
  const words = story.split(" ");

  return (
    <section className="story" id="story" tabIndex={-1}>
      <div className="wrap">
        <h2 className="story__statement" ref={ref}>
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </h2>

        <ul className="story__facts">
          {facts.map((fact) => (
            <li key={fact.title}>
              <h3>{fact.title}</h3>
              <p>{fact.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

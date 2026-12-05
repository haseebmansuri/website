import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dishes, menuTabs } from "../content.js";

export default function Menu() {
  const [tab, setTab] = useState(menuTabs[0]);
  const [picked, setPicked] = useState(null);
  const visible = dishes.filter((d) => d.tab === tab);

  // Choose a random dish other than the current pick and jump to its tab.
  const pickForMe = () => {
    const pool = dishes.filter((d) => d.name !== picked?.name);
    const next = pool[Math.floor(Math.random() * pool.length)];
    setTab(next.tab);
    setPicked(next);
  };

  return (
    <section className="menu" id="menu" tabIndex={-1}>
      <div className="wrap menu__grid">
        <div className="menu__intro">
          <h2>What to order</h2>
          <p>
            These are the drinks and plates guests mention most. Ordering is optional: sitting is free. Ask at the
            counter for today’s full list.
          </p>
          <button className="btn btn--lamp" onClick={pickForMe}>
            Pick something for me
          </button>
          <p className="menu__pick" aria-live="polite">
            {picked ? `Try the ${picked.name.toLowerCase()}. ${picked.note}` : ""}
          </p>
        </div>

        <div className="menu__board">
          <div className="tabs" role="tablist" aria-label="Menu sections">
            {menuTabs.map((name) => (
              <button
                key={name}
                role="tab"
                aria-selected={tab === name}
                className={`tabs__tab ${tab === name ? "is-on" : ""}`}
                onClick={() => setTab(name)}
              >
                {name}
                {tab === name && <motion.span layoutId="tab-underline" className="tabs__line" />}
              </button>
            ))}
          </div>

          <ul className="dishes" role="tabpanel">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((dish, i) => (
                <motion.li
                  key={dish.name}
                  layout
                  className={`dish ${picked?.name === dish.name ? "is-picked" : ""}`}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ delay: i * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setPicked(dish)}
                >
                  <span className="dish__name">{dish.name}</span>
                  <span className="dish__note">{dish.note}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </section>
  );
}

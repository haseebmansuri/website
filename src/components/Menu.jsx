import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { menu, menuNote } from "../menuData.js";
import { site } from "../content.js";

// Chalk line icons for the section headings.
const ICONS = {
  cup: (
    <>
      <path d="M8 22h24v8a10 10 0 0 1-10 10h-4A10 10 0 0 1 8 30z" />
      <path d="M32 25h4a4 4 0 0 1 0 8h-5" />
      <path className="chalk-steam" d="M15 17c-2-3 2-5 0-8M22 17c-2-3 2-5 0-8" />
    </>
  ),
  glass: (
    <>
      <path d="M11 10h22l-3 30H14z" />
      <path d="M12.5 20h19" />
      <path d="M26 4l-5 20" />
    </>
  ),
  plate: (
    <>
      <ellipse cx="22" cy="28" rx="17" ry="8" />
      <ellipse cx="22" cy="28" rx="9" ry="3.6" />
      <path d="M12 21l5-9 4 8 4-7 5 8" />
    </>
  ),
  cake: (
    <>
      <path d="M8 34V22l14-8 14 8v12z" />
      <path d="M8 27c4 3 8-3 14 0s10 3 14 0" />
      <path d="M22 14V8" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg className="sec__icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name] ?? ICONS.plate}
    </svg>
  );
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const isDrink = (icon) => icon === "cup" || icon === "glass";

export default function Menu() {
  const [tab, setTab] = useState(menu[0].tab);
  const [picked, setPicked] = useState(null);
  const scrollNext = useRef(false);

  // every dish with its tab, section and kind (drink or food), used by "Pick something for me"
  const all = useMemo(
    () =>
      menu.flatMap((t) =>
        t.sections.flatMap((s) => s.items.map((it) => ({ ...it, tab: t.tab, section: s.title, drink: isDrink(s.icon) })))
      ),
    []
  );

  const choose = (dish, scroll = false) => {
    const opposite = all.filter((d) => d.drink !== dish.drink);
    const pair = opposite[Math.floor(Math.random() * opposite.length)];
    scrollNext.current = scroll;
    setTab(dish.tab);
    setPicked({ ...dish, pair });
  };

  const pickForMe = () => {
    const pool = all.filter((d) => d.name !== picked?.name);
    choose(pool[Math.floor(Math.random() * pool.length)], true);
  };

  useEffect(() => {
    if (!picked || !scrollNext.current) return;
    scrollNext.current = false;
    const t = setTimeout(() => {
      document.getElementById(`dish-${slug(picked.name)}`)?.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 350);
    return () => clearTimeout(t);
  }, [picked]);

  const current = menu.find((m) => m.tab === tab);

  return (
    <section className="menu" id="menu" tabIndex={-1}>
      <div className="wrap menu__grid">
        <div className="menu__intro">
          <p className="menu__eyebrow">The real menu</p>
          <h2>What to order</h2>
          <p>
            From coffee and cold brew to Rooibos teas, thin-crust pizza and mezze. Ordering is optional: sitting is free.
          </p>
          <button className="btn btn--lamp" onClick={pickForMe}>
            Pick something for me
          </button>
          <div className="menu__pick" aria-live="polite">
            {picked && (
              <motion.div key={picked.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                <strong>Try the {picked.name.toLowerCase()}.</strong> {picked.desc ?? `From ${picked.section.toLowerCase()}, ₹${picked.price}.`}
                <button className="menu__pair" onClick={() => choose(picked.pair, true)}>
                  Goes well with: {picked.pair.name} <span aria-hidden="true">→</span>
                </button>
              </motion.div>
            )}
          </div>
        </div>

        <div className="menu__board">
          <div className="board__head">
            <span className="board__title">Today at Zen</span>
            <span className="board__sub">{site.area}</span>
          </div>

          <div className="tabs" role="tablist" aria-label="Menu sections">
            {menu.map(({ tab: name }) => (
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

            <motion.div
              key={tab}
              className="board__cols"
              role="tabpanel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {current.sections.map((sec) => (
                <section key={sec.title} className="sec">
                  <h3 className="sec__head">
                    <Icon name={sec.icon} />
                    {sec.title}
                  </h3>
                  {sec.note && <p className="sec__note">{sec.note}</p>}
                  <ul className="dishes">
                    {sec.items.map((dish) => {
                      const on = picked?.name === dish.name;
                      return (
                        <li key={dish.name} id={`dish-${slug(dish.name)}`} className={`dish ${on ? "is-picked" : ""}`}>
                          <button className="dish__btn" aria-pressed={on} onClick={() => choose({ ...dish, tab, section: sec.title, drink: isDrink(sec.icon) })}>
                            <span className="dish__top">
                              <span className="dish__name">{dish.name}</span>
                              {dish.v && (
                                <i className="mark mark--v" title="Vegan">
                                  V
                                </i>
                              )}
                              {dish.egg && (
                                <i className="mark" title="Contains egg">
                                  egg
                                </i>
                              )}
                              <span className="dish__dots" aria-hidden="true" />
                              <span className="dish__price">{dish.price}</span>
                            </span>
                            {dish.desc && <span className="dish__note">{dish.desc}</span>}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </motion.div>

          <p className="board__foot">{menuNote}</p>
        </div>
      </div>
    </section>
  );
}

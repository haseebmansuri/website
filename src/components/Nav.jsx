import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site, navLinks } from "../content.js";
import { scrollToId } from "../smooth.js";
import { isSoundOn, onSoundChange, toggleSound } from "../ambient.js";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(isSoundOn());
  useEffect(() => onSoundChange(setSound), []);

  const go = (id) => (event) => {
    event.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToId(id), 30);
  };

  return (
    <header className="nav">
      <a className="nav__brand" href="#top" onClick={go("top")} aria-label={`${site.name}, back to top`}>
        {site.name}
      </a>

      <nav className="nav__links" aria-label="Main">
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`} onClick={go(link.id)}>
            {link.label}
          </a>
        ))}
      </nav>

      <button className="nav__sound" aria-pressed={sound} onClick={toggleSound}>
        {sound ? "Sound on" : "Sound off"}
      </button>

      <button
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="nav__sheet"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 32px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 32px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 32px)" }}
            transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={go(link.id)}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.07 }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

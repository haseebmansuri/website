import { site, goodToKnow, photos, gufaStory, walkCredits } from "../content.js";
import Magnetic from "./Magnetic.jsx";

// every photo used on the page, once each, for the credits line
const allCredits = [...gufaStory, ...photos, ...walkCredits].filter((p, i, a) => a.findIndex((q) => q.file === p.file) === i);

export default function Visit() {
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;
  const tel = site.phone.replace(/[^\d+]/g, "");

  return (
    <section className="visit" id="visit" tabIndex={-1}>
      <div className="wrap visit__grid">
        <div>
          <h2>Come and sit</h2>
          <p className="visit__hours">{site.hours}</p>
          <p className="visit__help">{site.hoursHelp}</p>
          <address>{site.address}</address>
          <h3 className="visit__know">Good to know</h3>
          <ul className="visit__list">
            {goodToKnow.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="hero__actions">
            <Magnetic>
              <a className="btn btn--dark" href={directions} target="_blank" rel="noreferrer">
                Get directions
              </a>
            </Magnetic>
            {tel && (
              <Magnetic>
                <a className="btn btn--outline" href={`tel:${tel}`}>
                  Call {site.phone}
                </a>
              </Magnetic>
            )}
          </div>
        </div>

        <div className="visit__map">
          <iframe
            title={`Map to ${site.name}`}
            src={embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <footer className="foot">
        <span>
          {site.name}, {site.area}
        </span>
        <span>© 2026 All rights reserved. Concept design, not for reuse or copying.</span>
        <p className="foot__credits">
          Photos of the cafe (taken in 2012) and the Gufa, from Wikimedia Commons:{" "}
          {allCredits.map((p, i, all) => (
            <span key={p.file}>
              <a href={p.credit.page} target="_blank" rel="noreferrer">
                {p.credit.by}
              </a>{" "}
              ({p.credit.license}){i < all.length - 1 ? ", " : "."}
            </span>
          ))}{" "}
          The hero and the walk are these photos moved with depth maps; table spots are illustrative.
        </p>
      </footer>
    </section>
  );
}

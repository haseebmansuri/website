// Light copy protection for a sales demo. None of this stops a determined person (a browser
// has to download everything it shows), but it blocks casual copying and re-hosting.

// Hosts where the site is allowed to run. Add the client's real domain here when it goes live.
const ALLOWED_HOSTS = [];
const allowed = (h) =>
  h === "localhost" || h === "127.0.0.1" || h.endsWith(".vercel.app") || ALLOWED_HOSTS.includes(h);

export function hostAllowed() {
  return allowed(window.location.hostname);
}

export function blockSaving() {
  // no right-click menu or dragging on photos and the 3D canvas
  const media = (e) => e.target instanceof Element && e.target.closest("img, canvas, figure, video");
  document.addEventListener("contextmenu", (e) => media(e) && e.preventDefault());
  document.addEventListener("dragstart", (e) => media(e) && e.preventDefault());
}

// All the words and facts on the site live here. Edit this file, not the components.
// Facts come from public listings and articles (Knocksense, District, Arrival Guides,
// Holidify). Confirm hours, menu and phone with the cafe before launch.

export const site = {
  name: "Zen Cafe",
  area: "Navrangpura, Ahmedabad",
  tagline: "Slow down. A quiet garden cafe in front of Amdavad ni Gufa.",
  address: "Beside Amdavad ni Gufa, next to CEPT University, University Road, Navrangpura, Ahmedabad",
  hours: "Daily, around 3 pm to 8:30 pm.",
  hoursHelp: "Listings differ and timings change, so call before a long trip.",
  phone: "+91 96625 04013",
  mapsQuery: "Zen Cafe Amdavad ni Gufa Navrangpura Ahmedabad",
  studio: "Zyrac",
};

export const story =
  "Zen Cafe sits above one of India's strangest buildings: Amdavad ni Gufa, a cave built underground for the painter M.F. Husain by the architect Balkrishna Doshi. Come up from the cave for a coffee. Stay for the evening.";

export const facts = [
  {
    title: "A painter asked for a cave",
    text: "Husain asked his friend Doshi for a permanent home for his paintings. Gufa means cave in Gujarati.",
  },
  {
    title: "Light that moves",
    text: "Daylight comes in through snouts in the domes and slides across the floor as the day passes.",
  },
  {
    title: "A cafe above ground",
    text: "The gardens and the cafe were part of the second phase of the Gufa. Poetry readings and acoustic evenings have been held here.",
  },
];

// Numbers under the story. "to" counts up when it scrolls into view.
export const stats = [
  { to: 4.1, decimals: 1, label: "Rating on District, from 579 ratings" },
  { to: 400, prefix: "₹", label: "About, for two people (District)" },
  { text: "3 – 8:30", label: "pm, daily, per travel listings" },
];

export const marquee = [
  "Coffee", "Hot chocolate", "Iced tea", "Watermelon and basil juice", "Nachos",
  "Hummus", "Pizza", "Carrot cake", "Poetry nights", "Acoustic evenings",
];

export const menuTabs = ["Drinks", "Bites"];

export const dishes = [
  { name: "Cappuccino", tab: "Drinks", note: "Hot coffee, the classic order." },
  { name: "Hot chocolate", tab: "Drinks", note: "Rich and velvety, for a cooler evening." },
  { name: "Iced tea", tab: "Drinks", note: "Cold and light after a warm day." },
  { name: "Watermelon and basil juice", tab: "Drinks", note: "A fresh juice that guides single out." },
  { name: "Nachos", tab: "Bites", note: "Made for sharing at the table." },
  { name: "Hummus and chips", tab: "Bites", note: "A light bite with your coffee." },
  { name: "Pizza", tab: "Bites", note: "A simple, filling plate." },
  { name: "Carrot cake", tab: "Bites", note: "A cake the coffee pairs well with." },
];

// Freely licensed photos from Wikimedia Commons, credited in each caption and in the page footer.
// The cafe photos date from 2012, so tables and furniture may have changed since. When the cafe
// supplies current photos, put them in public/photos/ and change `file`, `title`, `text` and
// `credit` here. If a file is missing, a mosaic is shown instead.
const CC0 = { license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };
const BYSA3 = { license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" };
const BYSA4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const commons = (name) => `https://commons.wikimedia.org/wiki/File:${name}`;

export const photos = [
  {
    file: "cafe-tables.jpg",
    title: "Tables in front of the domes",
    text: "Wooden tables and folding chairs sit on the brick courtyard, with the white domes beside them.",
    seed: 11,
    credit: { by: "Jaimil joshi", page: commons("Zen_cafe.JPG"), ...BYSA3 },
  },
  {
    file: "cafe-sign.jpg",
    title: "The sign at the door",
    text: "An orange brush circle and the words zen cafe, at the Gufa.",
    seed: 23,
    credit: { by: "Umang Todi", page: commons("Zen_cafe_1.JPG"), ...BYSA3 },
  },
  {
    file: "cafe-statue.jpg",
    title: "Art in the garden",
    text: "A bold orange and black sculpture stands among the trees by the brick wall.",
    seed: 37,
    credit: { by: "Vaishal Dalal", page: commons("Statue--zen_cafe.jpg"), ...BYSA3 },
  },
  {
    file: "cave.jpg",
    title: "Inside the Gufa",
    text: "Tree-like pillars and painted forms. Locals once called it the Husain-Doshi Gufa.",
    seed: 41,
    credit: { by: "Open source historian", page: commons("Amdavad_Ni_Gufa_(2).jpg"), ...CC0 },
  },
  {
    file: "cafe-wall.jpg",
    title: "Brick, trees and domes",
    text: "The cafe's brick wall with the Gufa's roof just behind it.",
    seed: 59,
    credit: { by: "Palash Dugar", page: commons("Zen_cafe_2.JPG"), ...BYSA3 },
  },
];

// The Gufa's story as a scrolling film strip. Facts: Wikipedia (Amdavad ni Gufa) and Architect
// Magazine. Dates vary between sources, so none are shown. Photos are credited in the footer.
const BYSA4b = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
export const gufaStory = [
  {
    file: "gufa-entrance.jpg",
    kicker: "The ask",
    title: "A painter asked his friend for a cave.",
    text: "M.F. Husain wanted a permanent gallery for his work. He asked the architect Balkrishna Doshi, and together they planned a building under the ground.",
    credit: { by: "Vaishal Dalal", page: commons("Amdavad_ni_gufa.jpg"), ...BYSA3 },
  },
  {
    file: "gufa-view.jpg",
    kicker: "Under the ground",
    title: "Cool in the heat, hidden from the street.",
    text: "Ahmedabad's summers are fierce, so the gallery sits below the surface. A partly hidden stair leads down to a round door.",
    credit: { by: "Open source historian", page: commons("Amdavad_Ni_Gufa_(1).jpg"), ...CC0 },
  },
  {
    file: "gufa-mosaic.jpg",
    kicker: "An inch thick",
    title: "Broken plates, waste tiles, and a serpent.",
    text: "The domes are ferrocement just one inch thick, built by hand. They are covered in broken crockery and waste tiles, with a mosaic snake winding across.",
    credit: { by: "Mahargh Shah", page: commons("Amdavad_ni_Gufa2.JPG"), ...BYSA3 },
  },
  {
    file: "gufa-columns.jpg",
    kicker: "No straight walls",
    title: "Columns like tree trunks.",
    text: "Inside there are no straight walls, only circles and ellipses. Leaning, tree-like columns hold up the domes, and light comes down through snouts.",
    credit: { by: "Pratyush thaker", page: commons("Amdavadi_ni_Gufa_1.jpg"), ...BYSA4b },
  },
  {
    file: "gufa-painted.jpg",
    kicker: "Cave art",
    title: "Husain painted the walls.",
    text: "Bold colour and black line cover the curved walls, echoing ancient cave paintings. His largest piece, the serpent Sheshnag, runs about 100 feet.",
    credit: { by: "Pratyush thaker", page: commons("Amdavadi_ni_Gufa_6.jpg"), ...BYSA4b },
  },
  {
    file: "cafe-tables.jpg",
    kicker: "Come back up",
    title: "Then the garden, and the cafe.",
    text: "The paving, a second gallery and the cafe came in the second phase. Students, artists and travellers still sit out under the trees.",
    credit: { by: "Jaimil joshi", page: commons("Zen_cafe.JPG"), ...BYSA3 },
  },
];

// Photos used only in the hero and the walk (not in the story strip or gallery), for the credits.
export const walkCredits = [
  { file: "garden.jpg", credit: { by: "Vaishal Dalal", page: commons("Amdavad_ni_gufa-2.jpg"), ...BYSA3 } },
  { file: "domes.jpg", credit: { by: "Mahargh Shah", page: commons("Amdavad_ni_Gufa3.jpg"), ...BYSA3 } },
  { file: "inside.jpg", credit: { by: "Pratyush thaker", page: commons("Amdavadi_ni_Gufa_8.jpg"), ...BYSA4 } },
];

// Large photo revealed by the pinned scroll scene.
export const revealPhoto = {
  file: "reveal.jpg",
  credit: { by: "Kalyan07kumar", page: "https://commons.wikimedia.org/wiki/File:Amdavad_ni_Gufa,Ahmadabad.jpg", ...BYSA4 },
};

// Honest notes taken from guest reviews (TripAdvisor, Justdial, Wanderlog). Telling people
// this up front builds trust. Confirm each one with the cafe before launch.
export const goodToKnow = [
  "Sitting is free. Take any table, no order needed.",
  "Open to the sky, so go in the evening. Summer afternoons are hot.",
  "Guests mention there is no Wi-Fi. Bring a friend, not a laptop.",
  "Indoor seating is limited, and the cafe closes around 8:30 pm.",
];

// Lines shown over the scroll story, as fractions (0 to 1) of the scroll through that section.
// Change the words and timings to match your clip.
export const storyChapters = [
  { from: 0.04, to: 0.34, text: "Step out of the garden." },
  { from: 0.38, to: 0.68, text: "Into the Gufa." },
  { from: 0.72, to: 0.99, text: "Then a quiet cup under the trees." },
];

// The walk is built from real photos with depth maps (public/photos + public/depth). Each scene
// pushes the camera in toward `focus` (a point on the photo, 0 to 1) while you scroll through
// its stretch of the page (`from` to `to`, as a fraction of the section).
// Boundaries: dissolve at 0.20 and 0.52, a cut through black at 0.385 and 0.655.
export const walkScenes = [
  { photo: "domes.jpg", depth: "domes.png", from: 0, to: 0.2, k: [0.04, 0.55], focus: [0.5, 0.55] },
  { photo: "gufa-entrance.jpg", depth: "gufa-entrance.png", from: 0.2, to: 0.385, k: [0, 0.95], focus: [0.47, 0.6] },
  { photo: "cave.jpg", depth: "cave.png", from: 0.385, to: 0.52, k: [0, 0.75], focus: [0.5, 0.52] },
  { photo: "inside.jpg", depth: "inside.png", from: 0.52, to: 0.655, k: [0, 0.75], focus: [0.5, 0.45] },
  { photo: "cafe-tables.jpg", depth: "cafe-tables.png", from: 0.655, to: 0.8, k: [0.6, 0], focus: [0.5, 0.62] },
];
export const WALK_BOUNDS = [
  { p: 0.2, type: "dissolve" },
  { p: 0.385, type: "cut" },
  { p: 0.52, type: "dissolve" },
  { p: 0.655, type: "cut" },
];

export const worldChapters = [
  { from: 0.02, to: 0.17, text: "Under the trees, white domes." },
  { from: 0.22, to: 0.36, text: "Walk down to the door." },
  { from: 0.4, to: 0.5, text: "Inside the Gufa." },
  { from: 0.54, to: 0.63, text: "Painted like a cave." },
  { from: 0.675, to: 0.78, text: "Then up into the cafe." },
  { from: 0.81, to: 0.99, text: "Pick any table." },
];

// Tables you can pick on the cafe photo. `spot` is where each sits on the photo (0 to 1).
export const tables = [
  { name: "Under the bamboo", note: "Green all around you.", spot: [0.08, 0.68] },
  { name: "By the Gufa", note: "The domes at your back.", spot: [0.34, 0.58] },
  { name: "The quiet corner", note: "For two, and a long talk.", spot: [0.64, 0.61] },
  { name: "Lantern table", note: "Warm light at dusk.", spot: [0.82, 0.55] },
  { name: "Table for friends", note: "Room for the whole group.", spot: [0.57, 0.77] },
];
export const TABLE_PHOTO_AR = 4 / 3;

export const navLinks = [
  { id: "story", label: "Story" },
  { id: "menu", label: "Menu" },
  { id: "space", label: "The space" },
  { id: "visit", label: "Visit" },
];

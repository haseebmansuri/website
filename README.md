# Zen Cafe website

A concept site for Zen Cafe beside Amdavad ni Gufa, Ahmedabad. React + Vite + Motion (`motion/react`),
three.js (react-three-fiber) for the depth-photo scenes, and Lenis for smooth scrolling.

```
npm install
npm run dev      # local preview
npm run build    # files for hosting land in dist/
```

## Edit the content
Everything written on the site (text, hours, phone, story, table spots, photo credits) is in
`src/content.js`. The menu (items, prices, vegan and egg marks) is in `src/menuData.js`, copied from the cafe's printed menu. Facts came from public listings, Wikipedia and Architect Magazine. Confirm hours,
menu, phone and "sitting is free" with the cafe before launch.

## The page, in story order
1. Hero: a real photo of the Gufa's domes with depth (`components/Hero.jsx`, `three/HeroPhoto.jsx`).
2. The story of the cave: a scroll film strip with real photos (`components/GufaStory.jsx`).
3. The walk: garden, door, painted cave, then the cafe, where you pick a table and sit
   (`components/PhotoWalk.jsx`).
4. Menu (a chalkboard on a brick wall), the cafe photos, and the Visit section.

## Real photos with depth
`three/DepthStage.jsx` shows a photo plus a depth map (`public/depth/<name>.png`, near = bright) and
moves each pixel by how near it is, so pushing the camera in gives parallax. Scenes and table spots
are `walkScenes` and `tables` in `src/content.js`. The depth maps were made with Depth Anything V2
Small, run locally with transformers.js. To add a photo, make its depth map the same way, put both
in `public/`, and add it to `walkScenes`. Big camera moves stretch near edges, so keep moves gentle.

## Photos
All photos are from Wikimedia Commons, credited in the page footer (CC BY-SA or CC0). The cafe photos
were taken in 2012. To use the cafe's own photos, put them in `public/photos/` and update `photos` in
`src/content.js`. The menu (items, prices, vegan and egg marks) is in `src/menuData.js`, copied from the cafe's printed menu. Keep the credits for any Commons photo that stays.

## Sound
`src/ambient.js` makes a breeze, crickets, a cave drone and a courtyard murmur in the browser (no audio
files). It stays off until the visitor presses Sound in the nav.

## Hero video (optional)
Put a short, muted, looping `public/video/hero.mp4` (and `hero.jpg` poster) and `components/Hero.jsx`
fades it in behind the scene. With no file, nothing changes.

## Copy protection
See `src/protect.js`. The site only runs on localhost, *.vercel.app and hosts listed in `ALLOWED_HOSTS` (add the client domain there before launch). It is not indexed by search engines. This only deters casual copying.

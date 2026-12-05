import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { startSmoothScroll } from "./smooth.js";
import Progress from "./components/Progress.jsx";
import Sprout from "./components/Sprout.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Story from "./components/Story.jsx";
import GufaStory from "./components/GufaStory.jsx";
import PhotoWalk from "./components/PhotoWalk.jsx";
import Stats from "./components/Stats.jsx";
import Menu from "./components/Menu.jsx";
import Space from "./components/Space.jsx";
import Visit from "./components/Visit.jsx";

export default function App() {
  useEffect(() => startSmoothScroll(), []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#story">Skip to content</a>
      <Progress />
      <Sprout />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <GufaStory />
        <PhotoWalk />
        <Stats />
        <Menu />
        <Space />
        <Visit />
      </main>
    </MotionConfig>
  );
}

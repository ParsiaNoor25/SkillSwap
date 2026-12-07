import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

import Hero from "./components/Hero";
import SkillMarquee from "./components/SkillMarquee";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import FAQ from "./components/FAQ";
import Reviews from "./components/Reviews";
import CTA from "./components/CTA";
import SpinBadge from "./components/SpinBadge";

const Home = () => {
  // Reading-progress bar at the very top of the page
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <main className="overflow-x-clip font-inter text-ink">
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-violet-700"
      />
      <Hero />
      <SkillMarquee />
      <Features />
      <HowItWorks />
      <FAQ />
      <Reviews />
      <CTA />
      <SpinBadge />
    </main>
  );
};

export default Home;

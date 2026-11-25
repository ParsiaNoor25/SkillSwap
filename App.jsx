import { motion, useScroll, useSpring } from "framer-motion";
import Hero from "./components/Hero.jsx";
import SkillMarquee from "./components/SkillMarquee.jsx";
import Features from "./components/Features.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import FAQ from "./components/FAQ.jsx";
import Reviews from "./components/Reviews.jsx";
import CTA from "./components/CTA.jsx";
import SpinBadge from "./components/SpinBadge.jsx";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <main>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-primary"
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
}

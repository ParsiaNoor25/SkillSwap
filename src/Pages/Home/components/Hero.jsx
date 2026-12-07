import React from "react";
import { motion } from "framer-motion";
import Art from "./Art";
import Crowd from "./Crowd";
import { asset } from "../homeAssets";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const word = {
  hidden: { y: 60, opacity: 0, rotate: 3 },
  show: { y: 0, opacity: 1, rotate: 0, transition: { type: "spring", stiffness: 140, damping: 16 } },
};

const heroAvatars = [
  { src: asset("hero-1"), fb: "🧑🏽" },
  { src: asset("hero-2"), fb: "👩🏻" },
  { src: asset("hero-3"), fb: "👨🏾" },
];

function Line({ children }) {
  return (
    <motion.span variants={container} className="block overflow-hidden">
      {children.split(" ").map((w, i) => (
        <motion.span key={i} variants={word} className="mr-3 inline-block">
          {w}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center overflow-hidden bg-ink pt-10 text-white">
      {/* curtain background */}
      <div className="curtain" aria-hidden />
      <div className="curtain-glow" aria-hidden />

      <div className="relative z-10 flex flex-col items-center px-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 flex items-center gap-2 text-[11px] text-white/80"
        >
          <div className="flex -space-x-2">
            {heroAvatars.map((p, i) => (
              <motion.div
                key={i}
                className="relative inline-block"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
              >
                <div className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-white/90 text-sm">
                  <Art
                    src={p.src}
                    alt=""
                    className="h-full w-full object-cover"
                    fallback={<span>{p.fb}</span>}
                  />
                </div>
              </motion.div>
            ))}
          </div>
          A Skill Sharing Platform
        </motion.div>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="font-display text-6xl leading-[0.95] sm:text-7xl md:text-8xl"
        >
          <Line>Share Skills.</Line>
          <Line>Learn Together.</Line>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 max-w-lg text-sm text-white/80 md:text-base"
        >
          Learn&Share connects students on your campus. Share a skill, earn credits, and spend
          them learning from classmates. No fees. No expensive tutors. Just helping people.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-7 flex flex-wrap justify-center gap-3"
        >
          <motion.a
            href="#cta"
            whileHover={{ scale: 1.07, rotate: -1 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex h-8 items-center justify-center rounded-full bg-violet-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-800"
          >
            Start swapping ↗
          </motion.a>
          <motion.a
            href="#how-it-works"
            whileHover={{ scale: 1.07, rotate: 1 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex h-8 items-center justify-center rounded-full border border-white/40 px-5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            See how it works
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 60, damping: 14 }}
        className="relative z-10 mt-auto w-full"
      >
        <motion.div
          style={{ originY: 1 }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Art src={asset("hero")} className="w-full" fallback={<Crowd />} />
        </motion.div>
      </motion.div>
    </section>
  );
}

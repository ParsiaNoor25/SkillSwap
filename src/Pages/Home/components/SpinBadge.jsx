import React from "react";
import { motion } from "framer-motion";

export default function SpinBadge() {
  return (
    <motion.a
      href="#cta"
      aria-label="Join Learn&Share"
      className="fixed bottom-5 right-5 z-40 h-16 w-16"
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <circle cx="50" cy="50" r="48" fill="#0a0620" />
        <text fontSize="11" fill="#fff" letterSpacing="2">
          <textPath href="#circ">LEARN • SHARE • GROW • LEARN • SHARE •</textPath>
        </text>
      </motion.svg>
      <span className="absolute inset-0 m-auto flex h-8 w-8 items-center justify-center rounded-full bg-violet-700 font-display text-lg text-white">
        &
      </span>
    </motion.a>
  );
}

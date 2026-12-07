import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

const chips = [
  { t: "Peer-to-peer learning", c: "bg-[#f5bff2]", arrow: "#e879f9", pos: "left-[8%] top-[18%]", side: "r" },
  { t: "Earn credits by teaching", c: "bg-[#c6ff6b]", arrow: "#84cc16", pos: "left-[16%] top-[50%]", side: "r" },
  { t: "Made for students", c: "bg-[#fdb7a3]", arrow: "#fb923c", pos: "left-[10%] bottom-[8%]", side: "r" },
  { t: "Teach one, learn one", c: "bg-[#b6dcff]", arrow: "#38bdf8", pos: "right-[8%] top-[18%]", side: "l" },
  { t: "Learn from classmates", c: "bg-[#fdea6b]", arrow: "#eab308", pos: "right-[14%] top-[50%]", side: "l" },
  { t: "No fees, ever", c: "bg-[#c8c6ff]", arrow: "#818cf8", pos: "right-[10%] bottom-[8%]", side: "l" },
];

function Cursor({ color, className }) {
  return (
    <svg viewBox="0 0 24 24" className={`absolute h-5 w-5 ${className}`} fill={color}>
      <path d="M4 3l16 7-7 2-2 7z" />
    </svg>
  );
}

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative flex min-h-[26rem] items-center justify-center overflow-hidden bg-white bg-[linear-gradient(to_right,rgba(10,6,32,.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,6,32,.06)_1px,transparent_1px)] bg-[size:36px_36px] px-5 py-24"
    >
      {chips.map((c, i) => (
        <motion.div
          key={c.t}
          className={`absolute hidden md:block ${c.pos}`}
          animate={{ x: [0, 16, -10, 0], y: [0, -14, 10, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          whileHover={{ scale: 1.2 }}
        >
          <Cursor
            color={c.arrow}
            className={c.side === "r" ? "-right-5 -top-4 rotate-[8deg]" : "-left-5 -top-4 -scale-x-100 rotate-[8deg]"}
          />
          <span className={`block whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-medium ${c.c}`}>
            {c.t}
          </span>
        </motion.div>
      ))}

      <div className="relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 12 }}
          className="font-display text-5xl leading-[1.05] md:text-6xl"
        >
          Your skills are worth<br />something.
        </motion.h2>
        <p className="mx-auto mt-4 max-w-sm text-sm text-[#3d4451]/75">
          Join Learn&Share, share one thing you know, and start learning from the people around you.
        </p>
        <Link to="/register" className="mt-6 inline-block">
          <motion.span
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            whileHover={{ scale: 1.12, rotate: -2 }}
            whileTap={{ scale: 0.94 }}
            className="inline-flex h-8 cursor-pointer items-center justify-center rounded-full bg-violet-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-800"
          >
            Join the community ↗
          </motion.span>
        </Link>
      </div>
    </section>
  );
}

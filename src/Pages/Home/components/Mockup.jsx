import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Art from "./Art";
import { asset } from "../homeAssets";

const rows = [
  ["Python", "Public speaking", "Excel"],
  ["Video editing", "Graphic design", "Design"],
  ["IELTS prep", "Art", "Web development"],
];
const allPills = rows.flat();

const students = [
  { x: 28, y: 128, shirt: "#86efac", skin: "#f1c27d", hair: "#111", book: true },
  { x: 62, y: 112, shirt: "#a5b4fc", skin: "#8d5524", hair: "#111" },
  { x: 100, y: 124, shirt: "#fde047", skin: "#e0ac69", hair: "#3b2a1a", book: true },
  { x: 138, y: 110, shirt: "#f9a8d4", skin: "#c68642", hair: "#111" },
  { x: 172, y: 126, shirt: "#93c5fd", skin: "#f1c27d", hair: "#5b3a29", book: true },
];

function Student({ x, y, shirt, skin, hair, book, i }) {
  return (
    <motion.g
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2 + (i % 3) * 0.4, repeat: Infinity, delay: i * 0.25, ease: "easeInOut" }}
    >
      <g transform={`translate(${x} ${y})`}>
        <path d="M-19 110 Q-19 22 0 22 Q19 22 19 110Z" fill={shirt} stroke="#fff" strokeWidth="2" />
        {book && (
          <rect x="-11" y="34" width="22" height="15" rx="2" fill="#fff" stroke="#0a0620" strokeWidth="1.5" />
        )}
        <circle r="14" fill={skin} stroke="#fff" strokeWidth="2" />
        <path d="M-14 -1 Q-14 -18 0 -18 Q14 -18 14 -1 Q6 -10 -14 -1Z" fill={hair} stroke="#fff" strokeWidth="1.2" />
        <circle cx="-5" cy="2" r="1.5" fill="#0a0620" />
        <circle cx="5" cy="2" r="1.5" fill="#0a0620" />
        <path d="M-4 8 Q0 11 4 8" stroke="#0a0620" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </g>
    </motion.g>
  );
}

/** Fallback illustration (used only if src/assets/step.png is missing) */
function Campus() {
  return (
    <svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="200" height="220" fill="#0a0620" />
      <g stroke="#fff" strokeWidth="1.5" fill="#0a0620" strokeLinejoin="round">
        <polygon points="28,66 100,30 172,66" />
        <rect x="34" y="66" width="132" height="12" />
        <rect x="38" y="78" width="124" height="70" />
        <rect x="26" y="148" width="148" height="8" />
        <rect x="18" y="156" width="164" height="8" />
        <rect x="88" y="52" width="24" height="10" />
      </g>
      <g stroke="#fff" strokeWidth="1.5">
        {[52, 76, 100, 124, 148].map((cx) => (
          <line key={cx} x1={cx} y1="80" x2={cx} y2="146" />
        ))}
      </g>
      <g fill="#fff" opacity="0.9">
        {[64, 88, 112, 136].map((wx) => (
          <rect key={wx} x={wx - 4} y="96" width="8" height="12" />
        ))}
      </g>
      {students.map((s, i) => (
        <Student key={i} {...s} i={i} />
      ))}
    </svg>
  );
}

function Form() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % allPills.length), 1300);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col bg-[#f7f9ff] p-2 text-[7px] leading-tight sm:p-3 sm:text-[8px] md:text-[9px]">
      <p className="text-center font-display text-[10px] tracking-wide text-violet-700 sm:text-xs">
        LEARN<span className="text-ink">&</span>SHARE
      </p>

      <div className="mx-auto mt-1 h-[3px] w-4/5 overflow-hidden rounded-sm bg-slate-200">
        <motion.div
          className="h-full bg-violet-700"
          animate={{ width: ["20%", "75%", "20%"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <p className="mt-2 text-center font-semibold">What can you teach?</p>
      <p className="mt-0.5 text-center text-[6px] text-slate-500 sm:text-[7px]">
        Pick the skills you can share with other students.
      </p>

      <p className="mt-2 text-[6px] text-slate-500 sm:text-[7px]">Search for a skill</p>
      <div className="mt-0.5 rounded-sm border border-slate-200 bg-white px-1.5 py-1 text-slate-400">
        Type a skill...
      </div>

      <div className="mt-2 space-y-1">
        {rows.map((row, r) => (
          <div key={r} className="flex flex-wrap gap-1">
            {row.map((p, c) => {
              const idx = r * 3 + c;
              const on = active === idx;
              return (
                <motion.span
                  key={p}
                  animate={{ scale: on ? 1.1 : 1 }}
                  className={`rounded-full border px-1.5 py-0.5 ${
                    on ? "border-violet-700 bg-violet-700 text-white" : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  {p}
                </motion.span>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-auto flex gap-1.5 pt-2">
        <span className="flex-1 rounded-sm border border-slate-300 bg-white py-1 text-center">Back</span>
        <span className="flex-1 rounded-sm bg-violet-700 py-1 text-center text-white">Next</span>
      </div>
    </div>
  );
}

/** Blue panel + laptop. Left side uses src/assets/step.png (your illustration). */
export default function Mockup() {
  return (
    <div className="flex items-center justify-center rounded-xl bg-[#b4c6ff] p-4 md:p-7">
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="w-full max-w-lg"
      >
        <div className="grid aspect-[16/10] grid-cols-[1.15fr_1fr] overflow-hidden rounded-t-lg border-[5px] border-ink bg-ink">
          <div className="h-full w-full overflow-hidden bg-ink">
            <Art
              src={asset("step")}
              alt="Students on campus"
              className="h-full w-full object-cover object-top"
              fallback={<Campus />}
            />
          </div>
          <Form />
        </div>
        <div className="mx-auto h-2 w-[94%] rounded-b-xl bg-ink" />
      </motion.div>
    </div>
  );
}

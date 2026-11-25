import { motion } from "framer-motion";
import { skills } from "../data.js";

function SkillIcon({ icon }) {
  if (icon === "fx")
    return <span className="font-serif text-2xl font-semibold italic text-sky-500">ƒx</span>;
  if (icon === "eng")
    return (
      <span className="rounded-full bg-sky-300 px-2 py-1 text-[10px] font-bold text-white">
        ENG
      </span>
    );
  return <span className="text-2xl">{icon}</span>;
}

function Pill({ s, i }) {
  return (
    <div className="mx-2 flex items-center gap-2">
      <span className="badge badge-lg whitespace-nowrap rounded-full border border-[#f3d9b0] bg-[#fdebd0] px-4 py-4 text-xs font-medium transition-transform hover:-translate-y-1 hover:scale-110 hover:bg-[#fde047]">
        {s.label}
      </span>
      <motion.span
        className="inline-block"
        animate={{ rotate: [-10, 10, -10], y: [0, -3, 0] }}
        transition={{ duration: 2 + (i % 4) * 0.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <SkillIcon icon={s.icon} />
      </motion.span>
    </div>
  );
}

function Row({ dir, items }) {
  const list = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee overflow-hidden py-2">
      <div className={`marquee-track ${dir === "left" ? "marquee-left" : "marquee-right"}`}>
        {list.map((s, i) => (
          <Pill key={i} s={s} i={i} />
        ))}
      </div>
    </div>
  );
}

export default function SkillMarquee() {
  const rev = [...skills].reverse();
  return (
    <section className="bg-white py-4">
      <Row dir="left" items={skills} />
      <Row dir="right" items={rev} />
    </section>
  );
}

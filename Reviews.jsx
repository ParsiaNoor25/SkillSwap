import { motion } from "framer-motion";
import { reviewsTop, reviewsBottom } from "../data.js";
import SectionHead from "./SectionHead.jsx";
import Art from "./Art.jsx";

function Avatar({ r }) {
  return (
    <Art
      src={`/avatars/${r.photo}.png`}
      alt={r.name}
      className="h-9 w-9 rounded-full object-cover"
      fallback={
        <div className="avatar placeholder">
          <div className="h-9 w-9 rounded-full text-sm text-white" style={{ background: r.color }}>
            {r.name[0]}
          </div>
        </div>
      }
    />
  );
}

function Card({ r }) {
  return (
    <motion.div
      whileHover={{ y: -8, rotate: -1.5, scale: 1.04 }}
      className={`card mx-2 flex min-h-[9.5rem] w-80 shrink-0 flex-col justify-between rounded-xl p-5 ${r.bg}`}
    >
      <p className="text-xs leading-relaxed">“{r.text}”</p>
      <div className="mt-5 flex items-center gap-3">
        <Avatar r={r} />
        <div>
          <p className="text-xs font-semibold">{r.name}</p>
          <p className="text-[10px] text-neutral/60">{r.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

function Row({ dir, items }) {
  const list = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee overflow-hidden py-2">
      <div className={`marquee-track ${dir === "left" ? "marquee-left" : "marquee-right"}`}>
        {list.map((r, i) => (
          <Card key={i} r={r} />
        ))}
      </div>
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-cream py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          label="Reviews"
          title={"What students\nare saying"}
          text="Don't just take our word for it. See how students on campus are swapping skills, one session at a time."
        />
      </div>
      <Row dir="left" items={reviewsTop} />
      <Row dir="right" items={reviewsBottom} />
    </section>
  );
}

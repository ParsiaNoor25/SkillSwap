import React from "react";
import { motion } from "framer-motion";
import Art from "./Art";
import Marquee from "./Marquee";
import SectionHead from "./SectionHead";
import { reviewsTop, reviewsBottom } from "../homeData";
import { asset } from "../homeAssets";

function Avatar({ r }) {
  return (
    <Art
      src={asset(r.photo)}
      alt={r.name}
      className="h-9 w-9 rounded-full object-cover"
      fallback={
        <div
          className="flex h-9 w-9 items-center justify-center rounded-full text-sm text-white"
          style={{ background: r.color }}
        >
          {r.name[0]}
        </div>
      }
    />
  );
}

function ReviewCard({ r }) {
  return (
    <motion.div
      whileHover={{ y: -8, rotate: -1.5, scale: 1.04 }}
      className={`relative mx-2 flex min-h-[9.5rem] w-80 shrink-0 flex-col justify-between rounded-xl p-5 ${r.bg}`}
    >
      <p className="text-xs leading-relaxed">“{r.text}”</p>
      <div className="mt-5 flex items-center gap-3">
        <Avatar r={r} />
        <div>
          <p className="text-xs font-semibold">{r.name}</p>
          <p className="text-[10px] text-[#3d4451]/60">{r.role}</p>
        </div>
      </div>
    </motion.div>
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
      <Marquee dir="left" items={reviewsTop} renderItem={(r, i) => <ReviewCard key={i} r={r} />} />
      <Marquee dir="right" items={reviewsBottom} renderItem={(r, i) => <ReviewCard key={i} r={r} />} />
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";
import Art from "./Art";
import SectionHead from "./SectionHead";
import { arts } from "./FeatureArt";
import { features } from "../homeData";
import { asset } from "../homeAssets";

function Card({ f, i }) {
  const Doodle = f.art ? arts[f.art] : null;
  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.85, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (i % 3) * 0.1, type: "spring", stiffness: 120, damping: 14 }}
      whileHover={{ y: -8, rotate: i % 2 ? 1.2 : -1.2, scale: 1.02 }}
      className={`relative flex min-h-[11rem] flex-col overflow-hidden rounded-xl p-6 ${f.bg} ${f.cls} ${
        f.wide ? "md:flex-row md:items-center md:gap-6" : ""
      }`}
    >
      {Doodle && (
        <motion.div
          className={f.wide ? "shrink-0" : ""}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.1, rotate: -3 }}
        >
          <Art
            src={asset(`feat-${f.art}`)}
            className="w-44 sm:w-52"
            fallback={<Doodle />}
          />
        </motion.div>
      )}
      <div className={f.wide ? "" : "mt-auto pt-4"}>
        <h3 className="font-display text-2xl">{f.title}</h3>
        <p className="mt-2 text-xs leading-relaxed text-[#3d4451]/75">{f.text}</p>
      </div>
    </motion.article>
  );
}

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead
        label="What Learn&Share offers"
        title={"Everything you need\nto swap skills"}
        text="One simple cycle: share a skill, connect with a peer, learn together."
      />
      <div className="grid gap-3 md:auto-rows-[12rem] md:grid-cols-3">
        {features.map((f, i) => (
          <Card key={f.title} f={f} i={i} />
        ))}
      </div>
    </section>
  );
}

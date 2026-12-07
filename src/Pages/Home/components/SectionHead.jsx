import React from "react";
import { motion } from "framer-motion";

export default function SectionHead({ label, title, text }) {
  return (
    <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end">
      <div>
        <div className="mb-3 flex items-center gap-2">
          <motion.span
            initial={{ width: 0 }}
            whileInView={{ width: 28 }}
            viewport={{ once: true }}
            className="block h-px bg-violet-700"
          />
          <p className="text-[11px] font-medium text-violet-700">{label}</p>
        </div>
        <h2 className="font-display text-4xl leading-[1.05] md:text-5xl">
          {title.split("\n").map((l, i) => (
            <motion.span
              key={i}
              className="block"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
            >
              {l}
            </motion.span>
          ))}
        </h2>
      </div>
      <p className="max-w-sm text-sm text-[#3d4451]/70 md:justify-self-end">{text}</p>
    </div>
  );
}

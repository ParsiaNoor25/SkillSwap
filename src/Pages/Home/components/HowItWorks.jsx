import React from "react";
import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import Mockup from "./Mockup";
import Icon from "./Icon";
import { steps } from "../homeData";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-cream py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          label="How it works"
          title={"Four steps from curious\nto confident"}
          text="No payments, no paperwork. Just a friendly credit loop."
        />
        <div className="space-y-8 md:space-y-6">
          {steps.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <div key={s.title} className="grid items-stretch gap-6 md:grid-cols-2 md:gap-10">
                <motion.div
                  className={flip ? "md:order-2" : ""}
                  initial={{ opacity: 0, x: flip ? 120 : -120 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 70, damping: 15 }}
                  whileHover={{ scale: 1.03, rotate: flip ? 1 : -1 }}
                >
                  <Mockup />
                </motion.div>

                <motion.div
                  className={`flex flex-col justify-between gap-8 ${flip ? "md:order-1" : ""}`}
                  initial={{ opacity: 0, x: flip ? -80 : 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 70, damping: 15, delay: 0.1 }}
                >
                  <div>
                    <h3 className="font-display text-3xl">
                      {String(i + 1).padStart(2, "0")}. {s.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-sm text-[#3d4451]/75">{s.text}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {s.items.map((it, k) => (
                      <motion.div
                        key={it.t}
                        whileHover={{ y: -6 }}
                        className="rounded-lg p-2 transition-colors hover:bg-white"
                      >
                        <motion.span
                          className="inline-block text-violet-700"
                          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 2.6, repeat: Infinity, delay: k * 0.6 + i * 0.2 }}
                        >
                          <Icon name={it.icon} className="h-5 w-5" />
                        </motion.span>
                        <p className="mt-2 text-xs font-semibold">{it.t}</p>
                        <p className="mt-1 text-[11px] text-[#3d4451]/60">{it.d}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

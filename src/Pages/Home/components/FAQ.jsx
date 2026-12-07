import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqs } from "../homeData";

function ToggleIcon({ open }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8 12h8" />
      <motion.path
        d="M12 8v8"
        animate={{ opacity: open ? 0 : 1, rotate: open ? 90 : 0 }}
        transition={{ duration: 0.25 }}
      />
    </svg>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-8 px-5 py-20 md:grid-cols-2">
      <div>
        <div className="mb-3 flex items-center gap-2">
          <span className="block h-px w-7 bg-violet-700" />
          <p className="text-[11px] font-medium text-violet-700">FAQ</p>
        </div>
        <h2 className="font-display text-4xl leading-[1.05] md:text-5xl">
          Everything you<br />need to know
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ x: -4 }}
              className="overflow-hidden rounded-xl border border-[#f3e6c8] bg-cream"
            >
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm"
                aria-expanded={isOpen}
              >
                {f.q}
                <ToggleIcon open={isOpen} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="mx-4 border-t border-[#efe0bd] py-4 text-xs text-[#3d4451]/70">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

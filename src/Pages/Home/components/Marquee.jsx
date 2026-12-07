import React from "react";

/** Infinite horizontal scroller. Pauses on hover. */
export default function Marquee({ dir = "left", items, renderItem }) {
  const list = [...items, ...items, ...items, ...items];
  return (
    <div className="group overflow-hidden py-2">
      <div
        className={`flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
          dir === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {list.map((item, i) => renderItem(item, i))}
      </div>
    </div>
  );
}

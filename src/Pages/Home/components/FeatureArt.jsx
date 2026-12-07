import React from "react";
import { motion } from "framer-motion";

const S = {
  stroke: "#0a0620",
  strokeWidth: 5,
  strokeLinejoin: "round",
  strokeLinecap: "round",
};

function Profile() {
  return (
    <svg viewBox="0 0 200 160" className="w-44 sm:w-52">
      <g {...S} fill="#fff">
        <rect x="14" y="40" width="78" height="100" rx="8" transform="rotate(-8 53 90)" />
        <rect x="108" y="38" width="78" height="100" rx="8" transform="rotate(8 147 88)" />
        <rect x="34" y="28" width="116" height="104" rx="10" />
        <circle cx="68" cy="56" r="14" />
        <path d="M46 92c4-16 34-16 38 0" fill="none" />
        <path d="M100 48h36M100 64h36M100 80h36" fill="none" />
        <rect x="44" y="102" width="24" height="18" rx="4" />
        <rect x="76" y="102" width="24" height="18" rx="4" />
        <rect x="108" y="102" width="24" height="18" rx="4" />
        <circle cx="148" cy="130" r="16" fill="#fdea6b" />
      </g>
      <path d="M148 121l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#0a0620" />
      <motion.g
        {...S}
        fill="none"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <path d="M22 22l8 10M40 12l4 12M8 38l11 4" />
      </motion.g>
    </svg>
  );
}

function Calendar() {
  const dots = [];
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 5; i++) dots.push([28 + i * 18, 72 + j * 16]);

  return (
    <svg viewBox="0 0 200 150" className="w-40 shrink-0 sm:w-48">
      <g {...S} fill="#fff">
        <rect x="12" y="30" width="112" height="96" rx="8" />
        <path d="M12 54h112" fill="none" />
        <path d="M34 20v20M62 20v20M90 20v20" fill="none" />
        <circle cx="132" cy="92" r="40" />
        <path d="M132 58v6M132 120v6M98 92h6M160 92h6" fill="none" />
      </g>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#0a0620" />
      ))}
      <path d="M40 112l8 8 14-16" {...S} fill="none" />
      <g stroke="#0a0620" strokeWidth="5" strokeLinecap="round">
        <line x1="132" y1="92" x2="132" y2="70">
          <animateTransform attributeName="transform" type="rotate" from="0 132 92" to="360 132 92" dur="6s" repeatCount="indefinite" />
        </line>
        <line x1="132" y1="92" x2="148" y2="92">
          <animateTransform attributeName="transform" type="rotate" from="0 132 92" to="360 132 92" dur="40s" repeatCount="indefinite" />
        </line>
      </g>
    </svg>
  );
}

function Rating() {
  return (
    <svg viewBox="0 0 220 150" className="w-48 sm:w-56">
      <g {...S} fill="#fff">
        <rect x="20" y="30" width="170" height="70" rx="14" />
        <path d="M60 100l-6 24 28-24" />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${52 + i * 28} 65)`}>
          <motion.path
            d="M0 -11L3.2 -3.7 11 -3.2 5 2.2 6.8 9.8 0 5.6 -6.8 9.8 -5 2.2 -11 -3.2 -3.2 -3.7Z"
            fill="#0a0620"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.15 }}
          />
        </g>
      ))}
      <g transform="translate(176 108)">
        <rect x="-22" y="-22" width="44" height="44" rx="12" fill="#0a0620" stroke="#fff" strokeWidth="4" />
        <text textAnchor="middle" dominantBaseline="central" fontSize="22">
          👍
        </text>
      </g>
    </svg>
  );
}

export const arts = { profile: Profile, calendar: Calendar, rating: Rating };

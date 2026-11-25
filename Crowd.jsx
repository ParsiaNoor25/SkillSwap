import { motion } from "framer-motion";

/**
 * Placeholder illustration (bobbing cartoon students).
 * Replace this component with your exported Figma illustration:
 *   <img src="/hero.png" className="w-full" />
 */
const people = [
  { shirt: "#fde047", skin: "#f1c27d", hair: "#1c1c1c", item: "📖" },
  { shirt: "#a5b4fc", skin: "#8d5524", hair: "#111", item: "💻" },
  { shirt: "#f9a8d4", skin: "#e0ac69", hair: "#3b2a1a", item: "🎸" },
  { shirt: "#93c5fd", skin: "#c68642", hair: "#1c1c1c", item: "📚" },
  { shirt: "#fde047", skin: "#f1c27d", hair: "#5b3a29", item: "✏️" },
  { shirt: "#f9a8d4", skin: "#8d5524", hair: "#111", item: "🎨" },
  { shirt: "#c4b5fd", skin: "#e0ac69", hair: "#1c1c1c", item: "🎤" },
  { shirt: "#93c5fd", skin: "#c68642", hair: "#3b2a1a", item: "📓" },
];

export default function Crowd() {
  return (
    <div className="flex items-end justify-center gap-1 overflow-hidden px-2 sm:gap-3">
      {people.map((p, i) => (
        <motion.div
          key={i}
          className="relative flex flex-col items-center"
          animate={{ y: [0, -14, 0], rotate: [0, i % 2 ? 2 : -2, 0] }}
          transition={{ duration: 2.4 + (i % 3) * 0.4, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
          whileHover={{ y: -30, scale: 1.1 }}
          style={{ marginBottom: i % 2 ? 0 : 14 }}
        >
          <motion.span
            className="absolute -top-6 text-xl sm:text-2xl"
            animate={{ y: [0, -6, 0], rotate: [-8, 8, -8] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
          >
            {p.item}
          </motion.span>
          <svg viewBox="0 0 80 120" className="w-10 sm:w-16 md:w-24">
            <rect x="12" y="55" width="56" height="70" rx="24" fill={p.shirt} stroke="#0a0620" strokeWidth="3" />
            <circle cx="40" cy="32" r="22" fill={p.skin} stroke="#0a0620" strokeWidth="3" />
            <path d="M18 30 Q22 6 42 8 Q62 8 62 30 Q50 18 18 30Z" fill={p.hair} stroke="#0a0620" strokeWidth="2" />
            <circle cx="32" cy="34" r="2.5" fill="#0a0620" />
            <circle cx="48" cy="34" r="2.5" fill="#0a0620" />
            <path d="M33 43 Q40 49 47 43" stroke="#0a0620" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

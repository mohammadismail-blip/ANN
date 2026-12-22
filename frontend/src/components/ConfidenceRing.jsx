import { useId } from "react";
import { motion } from "motion/react";
import { useCountUp } from "../hooks.js";

/** Circular gauge: the arc draws itself and the number counts up. */
export default function ConfidenceRing({ value, tone = "ok", size = 168 }) {
  const id = useId().replace(/:/g, "");
  const text = useCountUp(value);
  const [a, b] = tone === "ok" ? ["#B6F36B", "#12B76A"] : ["#FBBF24", "#F97316"];
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        </defs>
        <circle cx="80" cy="80" r="68" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="12" />
        <motion.circle cx="80" cy="80" r="68" fill="none" stroke={`url(#${id})`} strokeWidth="12" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: Math.min(value, 100) / 100 }} transition={{ duration: 1.4, ease: [0.3, 0.7, 0.2, 1] }} />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="font-display text-4xl font-extrabold text-white">{text}<span className="text-xl">%</span></span>
        <span className="text-xs text-emerald-100/60">confidence</span>
      </div>
    </div>
  );
}

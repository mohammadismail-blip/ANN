import { motion } from "motion/react";

// Slowly drifting glow blobs over a faint grid.
export default function Background() {
  const blob = "pointer-events-none absolute rounded-full blur-3xl";
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="grid-bg absolute inset-0" />
      <motion.div className={`${blob} -left-40 -top-40 h-[34rem] w-[34rem] bg-leaf/25`} animate={{ x: [0, 80, 0], y: [0, 50, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className={`${blob} -right-40 top-1/3 h-[30rem] w-[30rem] bg-lime/15`} animate={{ x: [0, -70, 0], y: [0, 80, 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className={`${blob} bottom-[-12rem] left-1/3 h-[26rem] w-[26rem] bg-emerald-700/20`} animate={{ x: [0, 60, 0] }} transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }} />
    </div>
  );
}

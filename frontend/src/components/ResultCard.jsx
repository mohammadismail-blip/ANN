import { motion } from "motion/react";
import ConfidenceRing from "./ConfidenceRing.jsx";
import Badge from "./Badge.jsx";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] } } };

export default function ResultCard({ result }) {
  const { healthy, confidence } = result;
  const advice = healthy
    ? "No signs of disease found. Keep watering and monitoring as usual."
    : "Isolate the plant, remove badly affected leaves, and confirm the diagnosis with a local agronomist before treating.";
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-5">
      <motion.div variants={item} className="glass p-7">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-emerald-100/50">Plant</p>
            <h2 className="font-display text-4xl font-extrabold text-white">{result.plant}</h2>
            <p className="mt-4 text-xs uppercase tracking-widest text-emerald-100/50">Condition</p>
            <p className="mb-4 text-xl">{result.disease}</p>
            <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.6, type: "spring", stiffness: 300, damping: 14 }} className="inline-block">
              <Badge healthy={healthy} />
            </motion.div>
          </div>
          <ConfidenceRing value={confidence} tone={healthy ? "ok" : "warn"} />
        </div>
        {confidence < 50 && (
          <p className="mt-5 rounded-2xl bg-amber-400/10 px-4 py-3 text-sm text-amber-200">Low confidence. Try a sharper photo of a single leaf on a plain background.</p>
        )}
        <p className={`mt-5 rounded-2xl px-4 py-3 text-sm ${healthy ? "bg-lime/10 text-lime" : "bg-amber-400/10 text-amber-200"}`}>{advice}</p>
      </motion.div>

      <motion.div variants={item} className="glass p-7">
        <h3 className="mb-4 font-display text-xl font-bold text-white">Top 3 predictions</h3>
        <div className="space-y-4">
          {result.top.map((t, i) => (
            <div key={i}>
              <div className="mb-1.5 flex justify-between gap-4 text-sm">
                <span>{t.plant}: {t.disease}</span><b className="text-white">{t.confidence.toFixed(1)}%</b>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                <motion.div className="h-full rounded-full bg-gradient-to-r from-leaf to-lime" initial={{ width: 0 }} animate={{ width: `${t.confidence}%` }} transition={{ duration: 1.1, delay: 0.5 + i * 0.18, ease: [0.3, 0.7, 0.2, 1] }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

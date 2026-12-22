import { AnimatePresence, motion } from "motion/react";
import { Trash2, ScanLine } from "lucide-react";
import Badge from "../components/Badge.jsx";

export default function History({ history, clearHistory, goto }) {
  if (!history.length) {
    return (
      <div className="glass mx-auto max-w-lg p-10 text-center">
        <h1 className="font-display text-3xl font-extrabold text-white">No predictions yet</h1>
        <p className="mt-2 text-emerald-100/70">Analyse a leaf and it will show up here.</p>
        <button onClick={() => goto("home")} className="btn mt-6"><ScanLine className="h-4 w-4" />Analyse a leaf</button>
      </div>
    );
  }
  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-4">
        <h1 className="font-display text-4xl font-extrabold text-white">Prediction history</h1>
        <button onClick={clearHistory} className="btn-ghost"><Trash2 className="h-4 w-4" />Clear all</button>
      </div>
      <ul className="space-y-3">
        <AnimatePresence initial={false}>
          {history.map((h) => (
            <motion.li key={h.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -50 }} whileHover={{ x: 6 }}
              className="glass flex flex-wrap items-center gap-4 !rounded-2xl p-3 pr-5">
              {h.thumb ? <img src={h.thumb} alt="" className="h-16 w-16 rounded-xl object-cover" /> : <div className="h-16 w-16 rounded-xl bg-white/10" />}
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-white">{h.plant}: {h.disease}</p>
                <p className="truncate text-sm text-emerald-100/50">{h.file} · {h.time}</p>
              </div>
              <Badge healthy={h.healthy} />
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-white">{h.confidence.toFixed(1)}%</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

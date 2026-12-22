import { motion } from "motion/react";
import { Leaf, ScanLine, History, Cpu, Info } from "lucide-react";

const ITEMS = [["home", "Analyse", ScanLine], ["history", "History", History], ["model", "Model", Cpu], ["about", "About", Info]];

export default function Navbar({ page, setPage, count }) {
  return (
    <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 120, damping: 16 }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="glass flex items-center gap-1 !rounded-full px-2 py-2" aria-label="Main">
        <button onClick={() => setPage("home")} className="flex items-center gap-2 pl-3 pr-4 font-display text-lg font-extrabold text-white">
          <Leaf className="h-5 w-5 text-lime" />
          <span className="hidden sm:inline">PlantVillage<span className="text-lime"> AI</span></span>
        </button>
        {ITEMS.map(([id, label, Icon]) => (
          <button key={id} onClick={() => setPage(id)} aria-current={page === id ? "page" : undefined}
            className="relative rounded-full px-3 py-2 text-sm font-medium text-emerald-100/80 transition hover:text-white sm:px-4">
            {page === id && (
              <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/15" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
            )}
            <span className="relative flex items-center gap-2">
              <Icon className="h-4 w-4" />
              <span className="hidden md:inline">{label}</span>
              {id === "history" && count > 0 && <span className="rounded-full bg-lime px-1.5 text-xs font-bold text-ink">{count}</span>}
            </span>
          </button>
        ))}
      </nav>
    </motion.header>
  );
}

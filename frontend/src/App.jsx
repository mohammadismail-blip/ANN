import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Background from "./components/Background.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import History from "./pages/History.jsx";
import ModelInfo from "./pages/ModelInfo.jsx";
import About from "./pages/About.jsx";

const PAGES = { home: Home, history: History, model: ModelInfo, about: About };

export default function App() {
  const [page, setPage] = useState("home");
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("pv_history")) || []; } catch { return []; }
  });

  useEffect(() => {
    try { localStorage.setItem("pv_history", JSON.stringify(history)); } catch { /* storage full or blocked */ }
  }, [history]);

  const addHistory = (item) => setHistory((h) => [item, ...h].slice(0, 30));
  const Page = PAGES[page];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Background />
      <Navbar page={page} setPage={setPage} count={history.length} />
      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-28">
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
            <Page history={history} addHistory={addHistory} clearHistory={() => setHistory([])} goto={setPage} />
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="relative z-10 pb-8 text-center text-xs text-emerald-100/40">PlantVillage AI · Built with PyTorch, FastAPI and React</footer>
    </div>
  );
}

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { UploadCloud, Sparkles, RotateCcw, AlertTriangle, Microscope, Gauge, Leaf } from "lucide-react";
import { predict } from "../api.js";
import ResultCard from "../components/ResultCard.jsx";
import ConfidenceRing from "../components/ConfidenceRing.jsx";

const OK_TYPES = ["image/jpeg", "image/png"];
const MAX_BYTES = 10 * 1024 * 1024;
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1] } } };

/** Small square preview saved in history (keeps localStorage tiny). */
function makeThumb(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const m = Math.min(img.width, img.height);
      const c = document.createElement("canvas");
      c.width = c.height = 96;
      c.getContext("2d").drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 96, 96);
      resolve(c.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => resolve("");
    img.src = url;
  });
}

export default function Home({ addHistory }) {
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  function fail(msg) { setError(msg); setStatus("error"); }

  async function analyse(file) {
    if (!file) return;
    if (!OK_TYPES.includes(file.type)) { setPreview(null); return fail("Please upload a JPG, JPEG or PNG image."); }
    if (file.size > MAX_BYTES) { setPreview(null); return fail("That image is larger than 10 MB. Please upload a smaller file."); }
    const url = URL.createObjectURL(file);
    setPreview(url); setName(file.name); setResult(null); setError(""); setStatus("loading");
    try {
      // The short minimum wait lets the scan animation play even when the server answers instantly.
      const [r] = await Promise.all([predict(file), new Promise((ok) => setTimeout(ok, 1200))]);
      setResult(r); setStatus("done");
      addHistory({ id: Date.now(), time: new Date().toLocaleString([], { dateStyle: "medium", timeStyle: "short" }), file: file.name,
        thumb: await makeThumb(url), plant: r.plant, disease: r.disease, healthy: r.healthy, confidence: r.confidence });
    } catch (e) { fail(e.message); }
  }

  function reset() { setStatus("idle"); setPreview(null); setResult(null); setError(""); }

  return (
    <AnimatePresence mode="wait">
      {status === "idle" ? (
        <motion.div key="idle" exit={{ opacity: 0, y: -16 }}>
          <Hero />
          <motion.label
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); analyse(e.dataTransfer.files?.[0]); }}
            animate={{ scale: drag ? 1.02 : 1, borderColor: drag ? "#B6F36B" : "rgba(182,243,107,.35)" }} whileHover={{ scale: 1.01 }}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass mt-16 flex cursor-pointer flex-col items-center gap-4 border-2 border-dashed px-6 py-16 text-center focus-within:ring-2 focus-within:ring-lime">
            <input type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" className="sr-only"
              onChange={(e) => { analyse(e.target.files?.[0]); e.target.value = ""; }} />
            <motion.div animate={{ y: [0, -9, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="grid h-16 w-16 place-items-center rounded-2xl bg-lime/15 text-lime"><UploadCloud className="h-8 w-8" /></motion.div>
            <div>
              <p className="font-display text-2xl font-bold text-white">{drag ? "Drop it here" : "Drag and drop a leaf photo"}</p>
              <p className="mt-1 text-sm text-emerald-100/60">JPG, JPEG or PNG, up to 10 MB</p>
            </div>
            <span className="btn">Browse files</span>
          </motion.label>
        </motion.div>
      ) : (
        <motion.div key="work" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="glass relative overflow-hidden p-2">
              {preview ? <img src={preview} alt="Uploaded leaf" className="aspect-square w-full rounded-2xl object-cover" />
                : <div className="grid aspect-square place-items-center text-emerald-100/40"><Leaf className="h-16 w-16" /></div>}
              {(status === "loading" || status === "done") && preview && (
                <motion.div key={status} initial={{ top: "-18%" }} animate={{ top: "100%" }}
                  transition={{ duration: 1.5, ease: "easeInOut", repeat: status === "loading" ? Infinity : 1 }}
                  className="pointer-events-none absolute inset-x-2 h-24 border-b-2 border-lime bg-gradient-to-b from-transparent via-lime/35 to-transparent" />
              )}
            </div>
            {name && <p className="mt-3 truncate text-sm text-emerald-100/60">{name}</p>}
            <button onClick={reset} className="btn-ghost mt-4"><RotateCcw className="h-4 w-4" />Clear image and upload another</button>
          </div>
          <div>
            {status === "loading" && <Skeleton />}
            {status === "error" && (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} role="alert" className="glass border-red-400/30 p-7">
                <AlertTriangle className="mb-3 h-8 w-8 text-red-300" />
                <h3 className="font-display text-xl font-bold text-white">We couldn't analyse that image</h3>
                <p className="mt-2 text-red-200/90">{error}</p>
              </motion.div>
            )}
            {status === "done" && result && <ResultCard result={result} />}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Skeleton() {
  return (
    <div className="glass space-y-5 p-7" aria-live="polite">
      <p className="flex items-center gap-2 font-display text-xl font-bold text-white"><Sparkles className="h-5 w-5 text-lime" />Analysing leaf…</p>
      {[70, 45, 90, 60].map((w, i) => (
        <motion.div key={i} className="h-4 rounded-full bg-white/10" style={{ width: `${w}%` }}
          animate={{ opacity: [0.3, 0.9, 0.3] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.15 }} />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <motion.section variants={container} initial="hidden" animate="show" className="grid items-center gap-12 pt-6 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <motion.span variants={item} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-lime">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-lime" /></span>
          AI leaf diagnosis
        </motion.span>
        <motion.h1 variants={item} className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Know your leaf's health{" "}<span className="bg-gradient-to-r from-lime to-leaf bg-clip-text text-transparent">in seconds.</span>
        </motion.h1>
        <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-emerald-100/70">
          Upload a photo of a single plant leaf. A convolutional neural network identifies the plant, flags disease, and shows how confident it is.
        </motion.p>
        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3 text-sm">
          {[[Leaf, "Plant species"], [Microscope, "Disease detection"], [Gauge, "Confidence scores"]].map(([Icon, label]) => (
            <motion.span key={label} whileHover={{ y: -4 }} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2"><Icon className="h-4 w-4 text-lime" />{label}</motion.span>
          ))}
        </motion.div>
      </div>
      <motion.div variants={item} className="hidden lg:block">
        <motion.div animate={{ y: [0, -14, 0], rotate: [-1.5, 1.5, -1.5] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} className="glass mx-auto max-w-xs p-6">
          <p className="mb-4 text-xs uppercase tracking-widest text-emerald-100/50">Sample output</p>
          <div className="flex justify-center"><ConfidenceRing value={96.4} size={150} /></div>
          <p className="mt-4 text-center font-display text-xl font-bold text-white">Tomato</p>
          <p className="text-center text-sm text-emerald-100/70">Early blight</p>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

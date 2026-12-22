import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { getModelInfo, assetUrl } from "../api.js";
import { useCountUp } from "../hooks.js";

function Stat({ label, value }) {
  const text = useCountUp(value);
  return (
    <motion.div whileHover={{ y: -4 }} className="glass p-6 text-center">
      <p className="font-display text-4xl font-extrabold text-lime">{text}<span className="text-xl">%</span></p>
      <p className="mt-1 text-sm text-emerald-100/60">{label}</p>
    </motion.div>
  );
}

export default function ModelInfo() {
  const [info, setInfo] = useState(null);
  const [err, setErr] = useState("");
  useEffect(() => { getModelInfo().then(setInfo).catch((e) => setErr(e.message)); }, []);

  if (err) return <p role="alert" className="glass mx-auto max-w-lg p-8 text-center text-red-200">{err}</p>;
  if (!info) return <p className="text-center text-emerald-100/60">Loading model information…</p>;

  const m = info.metrics || {};
  const stats = [["Test accuracy", m.test_accuracy], ["Precision", m.precision_weighted * 100], ["Recall", m.recall_weighted * 100], ["F1 score", m.f1_weighted * 100]];
  const layers = ["Input 224×224×3", "Conv 32", "Pool", "Conv 64", "Pool", "Conv 128", "Pool", "Flatten", "Dense 128", "Dense 64", `Softmax ${info.num_classes}`];
  const titles = { "training_curves.png": "Training and validation curves", "confusion_matrix.png": "Confusion matrix" };

  return (
    <div className="space-y-8">
      <h1 className="font-display text-4xl font-extrabold text-white">Model information</h1>
      {m.test_accuracy != null && (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([l, v]) => <Stat key={l} label={l} value={v} />)}</div>
          {m.verdict && <p className="text-sm text-emerald-100/60">Weighted averages on the test set. {m.verdict}</p>}
        </>
      )}
      <div className="glass p-7">
        <h2 className="mb-5 font-display text-xl font-bold text-white">Architecture</h2>
        <div className="flex flex-wrap items-center gap-2">
          {layers.map((l, i) => (
            <span key={i} className="flex items-center gap-2">
              <motion.span initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07, type: "spring", stiffness: 260, damping: 18 }}
                className="rounded-xl bg-lime/10 px-3 py-2 text-sm font-bold text-lime ring-1 ring-lime/20">{l}</motion.span>
              {i < layers.length - 1 && <span className="text-leaf">→</span>}
            </span>
          ))}
        </div>
        <p className="mt-5 text-sm text-emerald-100/60">{info.parameters.toLocaleString()} parameters · Adam · CrossEntropyLoss · batch size 32 · 70/15/15 split · ReLU after each Conv · Dropout in Dense layers</p>
      </div>
      {info.assets.map((a) => (
        <motion.div key={a} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass p-5">
          <h2 className="mb-4 px-2 font-display text-xl font-bold text-white">{titles[a]}</h2>
          <img src={assetUrl(a)} alt={titles[a]} className="w-full rounded-2xl bg-white" />
        </motion.div>
      ))}
    </div>
  );
}

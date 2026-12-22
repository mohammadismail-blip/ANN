import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { getModelInfo } from "../api.js";

export default function About() {
  const [classes, setClasses] = useState([]);
  useEffect(() => { getModelInfo().then((i) => setClasses(i.classes)).catch(() => {}); }, []);

  const byPlant = classes.reduce((acc, c) => ((acc[c.plant] ||= []).push(c), acc), {});

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="font-display text-4xl font-extrabold text-white">About PlantVillage AI</h1>
      <div className="glass space-y-4 p-7 leading-relaxed text-emerald-100/80">
        <p>PlantVillage AI classifies plant leaf photos as healthy or diseased using a convolutional neural network trained from scratch in PyTorch on the PlantVillage dataset.</p>
        <p><b className="text-white">How it works:</b> your image is resized to 224 × 224, normalised with the same statistics used in training, passed through the CNN, and turned into probabilities with Softmax. The three most likely classes are shown.</p>
        <p className="text-sm text-emerald-100/50">This is a learning and screening aid. The dataset consists of lab-style leaf photos, so accuracy on field photos with busy backgrounds can be lower. Confirm important diagnoses with an agronomist.</p>
      </div>
      {classes.length > 0 && (
        <div className="glass p-7">
          <h2 className="mb-4 font-display text-xl font-bold text-white">What it can recognise</h2>
          <div className="space-y-5">
            {Object.entries(byPlant).map(([plant, list]) => (
              <div key={plant}>
                <p className="mb-2 font-bold text-white">{plant}</p>
                <div className="flex flex-wrap gap-2">
                  {list.map((c) => (
                    <motion.span key={c.disease} whileHover={{ y: -3 }} className={`rounded-full px-3 py-1 text-sm ring-1 ${c.healthy ? "bg-lime/10 text-lime ring-lime/25" : "bg-white/5 text-emerald-100/80 ring-white/10"}`}>{c.disease}</motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

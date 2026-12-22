import { CheckCircle2, AlertTriangle } from "lucide-react";

export default function Badge({ healthy }) {
  const cls = healthy ? "bg-lime/15 text-lime ring-lime/30" : "bg-amber-400/15 text-amber-300 ring-amber-400/30";
  const Icon = healthy ? CheckCircle2 : AlertTriangle;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ring-1 ${cls}`}>
      <Icon className="h-4 w-4" />{healthy ? "Healthy leaf" : "Disease detected"}
    </span>
  );
}

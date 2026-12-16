import { TrendingDown, TrendingUp } from "lucide-react";

// trend: "up" (green) or "down" (red); note e.g. "10% More than yesterday"
export default function StatBlock({ label, value, trend, note }) {
  const up = trend === "up";
  const Icon = up ? TrendingUp : TrendingDown;

  return (
    <div className="min-w-0 flex-1">
      <p className="text-base font-semibold text-slate-900">{label}</p>
      <p className="mt-3 text-xl font-semibold text-slate-900">{value}</p>
      {note && (
        <div className="mt-4">
          <Icon className={`h-5 w-5 ${up ? "text-emerald-500" : "text-red-600"}`} />
          <p className="text-sm text-slate-500">{note}</p>
        </div>
      )}
    </div>
  );
}

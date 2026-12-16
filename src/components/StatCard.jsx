// change: e.g. "+12% vs yesterday"; trend: "up" | "down" controls the color
export default function StatCard({ label, value, change, trend }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
      {change && (
        <p className={`mt-1 text-sm ${trend === "down" ? "text-red-600" : "text-emerald-600"}`}>
          {change}
        </p>
      )}
    </div>
  );
}

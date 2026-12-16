import { useEffect } from "react";
import { MapPin, X } from "lucide-react";

const severityStyle = {
  High: "bg-[#c62828]",
  Medium: "bg-[#ff9800]",
  Low: "bg-[#00a67e]",
};

// alerts: [{ id, time, title, zone, severity }]. TODO: feed from the Socket.IO "alert" event.
export default function AlertsDrawer({ open, onClose, alerts }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <aside
        role="dialog"
        aria-label="Alerts"
        className="relative flex h-full w-full max-w-sm flex-col bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-5">
          <h2 className="text-xl font-semibold text-slate-900">Alerts</h2>
          <button onClick={onClose} aria-label="Close alerts" className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-5">
          {alerts.length === 0 && <li className="py-8 text-center text-sm text-slate-500">No alerts yet.</li>}
          {alerts.map((a, i) => (
            <li
              key={a.id}
              className={`rounded-xl border p-3 sm:p-4 ${
                i === 0 ? "border-[#2bb5a8]/60 bg-[#cdf0ee]/60" : "border-slate-200 bg-white"
              }`}
            >
              <p className="text-sm text-slate-500">{a.time}</p>
              <p className="mt-1 text-base font-semibold text-slate-900">{a.title}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span className="truncate">{a.zone}</span>
                </span>
                <span className={`rounded-md px-2.5 py-1 text-xs font-semibold text-white ${severityStyle[a.severity] ?? "bg-slate-500"}`}>
                  {a.severity}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

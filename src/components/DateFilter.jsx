import { useState } from "react";
import { Calendar } from "lucide-react";

const OPTIONS = ["Today", "Yesterday"];

// Date filter button from the design. TODO: swap for a real date picker if the API needs ranges.
export default function DateFilter({ value = "Today", onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full sm:w-56">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex h-11 w-full items-center gap-3 rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-800"
      >
        <Calendar className="h-5 w-5" />
        {value}
      </button>
      {open && (
        <ul className="absolute right-0 z-20 mt-1 w-full rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
          {OPTIONS.map((opt) => (
            <li key={opt}>
              <button
                onClick={() => {
                  onChange?.(opt);
                  setOpen(false);
                }}
                className="w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-100"
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

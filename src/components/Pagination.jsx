import { ChevronLeft, ChevronRight } from "lucide-react";

function getPages(current, total) {
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  if (total <= 5) return range(1, total);
  if (current <= 3) return [1, 2, 3, "...", total];
  if (current >= total - 2) return [1, "...", total - 2, total - 1, total];
  return [1, "...", current, "...", total];
}

export default function Pagination({ page, totalPages, onChange }) {
  const pages = getPages(page, totalPages);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 py-3 sm:gap-3 sm:py-4">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100 disabled:opacity-30"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {pages.map((p, i) =>
        p === "..." ? (
          <span key={`dots-${i}`} className="px-1 text-sm text-slate-500 sm:px-2">
            ...
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
            className={`min-w-8 rounded-md px-2 py-1 text-sm ${
              p === page ? "bg-teal-50 font-semibold text-teal-800 border-b-2 border-teal-500 " : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className="flex h-9 w-9 items-center justify-center rounded-lg  text-slate-700 transition hover:bg-slate-100 disabled:opacity-30"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </nav>
  );
}

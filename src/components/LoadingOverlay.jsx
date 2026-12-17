export default function LoadingOverlay({ message }) {
  return (
    <div className="absolute inset-0 z-20 flex items-start justify-center bg-[#f6f7f9] px-4 pt-24 sm:pt-32">
      <div role="status" aria-live="polite" className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-lg shadow-slate-900/5">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-teal-600" />
        <span className="text-sm font-medium text-slate-700">{message}</span>
      </div>
    </div>
  );
}

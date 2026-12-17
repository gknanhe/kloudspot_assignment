import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, MapPin } from "lucide-react";

export default function SiteSelect({ sites, value, onChange, loading, disabled }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const ref = useRef(null);

  const selected = sites.find((s) => s.siteId === value);
  const isDisabled = disabled || loading || sites.length === 0;

  // close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = () => {
    if (isDisabled) return;
    setActive(Math.max(0, sites.findIndex((s) => s.siteId === value)));
    setOpen((o) => !o);
  };

  const choose = (id) => {
    onChange(id);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (isDisabled) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return toggle();
      setActive((i) =>
        e.key === "ArrowDown" ? Math.min(i + 1, sites.length - 1) : Math.max(i - 1, 0)
      );
    } else if ((e.key === "Enter" || e.key === " ") && open && active >= 0) {
      e.preventDefault();
      choose(sites[active].siteId);
    }
  };

  const label = loading ? "Loading sites..." : selected?.name ?? "No sites available";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        onKeyDown={handleKeyDown}
        disabled={isDisabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select site"
        className={`flex h-10 w-full min-w-0 max-w-[320px] items-center gap-2 rounded-lg border bg-white px-3 text-base text-slate-800 outline-none transition hover:border-slate-400 focus-visible:ring-2 focus-visible:ring-[#009688]/20 disabled:opacity-60 sm:min-w-[220px] ${
          open ? "border-[#009688]" : "border-slate-300"
        }`}
      >
        <MapPin className="h-5 w-5 shrink-0" />
        <span className="flex-1 truncate text-left">{label}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Sites"
          className="absolute left-0 top-full z-30 mt-2 max-h-72 w-max min-w-full max-w-[calc(100vw-2rem)] overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg sm:max-w-sm"
        >
          {sites.map((site, i) => {
            const isSelected = site.siteId === value;
            return (
              <li
                key={site.siteId}
                role="option"
                aria-selected={isSelected}
                onClick={() => choose(site.siteId)}
                onMouseEnter={() => setActive(i)}
                className={`flex cursor-pointer items-center justify-between gap-6 px-4 py-2.5 ${
                  isSelected ? "bg-[#e6f4f3]" : active === i ? "bg-slate-100" : ""
                }`}
              >
                <div className="min-w-0">
                  <p className={`truncate text-base text-slate-900 ${isSelected ? "font-medium" : ""}`}>
                    {site.name}
                  </p>
                  {(site.city || site.country) && (
                    <p className="truncate text-sm text-slate-500">
                      {[site.city, site.country].filter(Boolean).join(", ")}
                    </p>
                  )}
                </div>
                {isSelected && <Check className="h-5 w-5 shrink-0 text-[#009688]" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

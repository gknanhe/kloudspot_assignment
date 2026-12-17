const cap = (s = "") => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

// "15/12/2026 19:59:59" -> "07:59 PM"
export function formatLocalTime(local) {
  if (!local) return "--";
  const [hh, mm] = local.slice(11, 16).split(":").map(Number);
  const suffix = hh >= 12 ? "PM" : "AM";
  const h12 = hh % 12 || 12;
  return `${String(h12).padStart(2, "0")}:${String(mm).padStart(2, "0")} ${suffix}`;
}

// 5.64 -> "00:06" (hh:mm)
export function formatDwellHM(minutes) {
  if (minutes === null || minutes === undefined) return "--";
  const total = Math.round(minutes);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// "Mrs. Bethany Cormier" -> "BC"
export function initials(name = "") {
  const words = name
    .replace(/^(mr|mrs|ms|miss|dr)\.?\s+/i, "")
    .split(" ")
    .filter(Boolean);
  return words.slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

export const formatGender = cap;
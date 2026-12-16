const HOUR = 3600000;
const pad = (n) => String(n).padStart(2, "0");

export function formatDwell(minutes = 0) {
    const m = Math.floor(minutes);
    const s = Math.round((minutes - m) * 60);
    return `${pad(m)}min ${pad(s)}sec`;
}


export function change(curr, prev, label) {
    if (!prev) return {};
    const pct = ((curr - prev) / prev) * 100;
    const up = pct >= 0;
    return { trend: up ? "up" : "down", note: `${Math.round(Math.abs(pct))}% ${up ? "More" : "Less"} than ${label}` };

}


// "15/12/2026 11:00:00" -> "11:00"
const hourLabel = (local) => {
    const [h, m] = local.slice(11, 16).split(":");
    return `${Number(h)}:${m}`;
};


export function buildOccupancy(buckets, now) {
    const first = buckets.findIndex((b) => b.avg > 0); // skip hours before opening
    const list = first === -1 ? [] : buckets.slice(first);
    const series = list.map((b) => ({
        time: hourLabel(b.local),
        occupancy: b.utc <= now ? b.avg : undefined, // no data for future hours
    }));

    const liveBucket = list.find((b) => b.utc <= now && now < b.utc + HOUR) ?? null;
    return { series, liveBucket, liveTime: liveBucket ? hourLabel(liveBucket.local) : null };
}



const MALE_COLOR = "#7fb3b0";
const FEMALE_COLOR = "#b2dfdb";

export function buildDemographics(buckets, now) {
  const first = buckets.findIndex((b) => b.male > 0 || b.female > 0); // skip closed hours
  const list = first === -1 ? [] : buckets.slice(first);

  const series = list.map((b) => ({
    time: hourLabel(b.local),
    male: b.utc <= now ? Math.round(b.male) : undefined, // no data for future hours
    female: b.utc <= now ? Math.round(b.female) : undefined,
  }));

  // Donut: share of each gender over the day so far
  const past = list.filter((b) => b.utc <= now);
  const male = past.reduce((sum, b) => sum + b.male, 0);
  const female = past.reduce((sum, b) => sum + b.female, 0);
  const total = male + female;
  const malePct = total ? Math.round((male / total) * 100) : 0;

  const split = total
    ? [
        { name: "Male", value: malePct, color: MALE_COLOR },
        { name: "Female", value: 100 - malePct, color: FEMALE_COLOR },
      ]
    : [];

  return { series, split };
}









export { HOUR };
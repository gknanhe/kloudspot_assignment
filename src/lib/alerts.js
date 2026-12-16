const cap = (s = "") => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

// "March 03 2025 10:12" in the site's time zone
function formatTime(ts, timeZone) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      month: "long",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
      .formatToParts(new Date(ts))
      .map((x) => [x.type, x.value])
  );
  return `${p.month} ${p.day} ${p.year} ${p.hour}:${p.minute}`;
}

// Alert payload -> the shape AlertsDrawer expects
export function normalizeAlert(p, site) {
  return {
    id: p.eventId,
    time: formatTime(p.ts, site?.timezone),
    title: `${p.personName} ${p.direction === "exit" ? "Exited" : "Entered"}`,
    zone: p.zoneName,
    severity: cap(p.severity), // "low" -> "Low", matches the badge colors
  };
}

// The server broadcasts every site, so keep only the selected one
export const matchesSite = (payload, siteId) => !!siteId && payload?.siteId === siteId;
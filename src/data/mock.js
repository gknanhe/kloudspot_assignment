// Placeholder data so the UI renders before the APIs are connected.

const times = [];
for (let h = 8; h <= 18; h++) {
  times.push(`${h}:00`);
  if (h < 18) times.push(`${h}:30`);
}

export const LIVE_TIME = "16:30";
const liveIndex = times.indexOf(LIVE_TIME);

// Occupancy stops at the LIVE marker (no future data)
export const occupancySeries = times.map((time, i) => ({
  time,
  occupancy: i <= liveIndex ? Math.round(150 + i * 2.4 + Math.sin(i) * 6) : undefined,
}));

export const demographicsSeries = times.map((time, i) => ({
  time,
  male: Math.round(178 + i * 2 + Math.sin(i) * 5),
  female: Math.round(135 + i * 1.4 + Math.cos(i) * 4),
}));

export const demographicsSplit = [
  { name: "Male", value: 55, color: "#7fb3b0" },
  { name: "Female", value: 45, color: "#b2dfdb" },
];

export const people = [
  ["Alice Johnson", "Female"], ["Brian Smith", "Male"], ["Catherine Lee", "Female"],
  ["David Brown", "Male"], ["Eva White", "Female"], ["Frank Green", "Male"],
  ["Grace Taylor", "Female"], ["Henry Wilson", "Male"], ["Isabella Martinez", "Female"],
  ["Jack Thompson", "Male"], ["Katherine Anderson", "Female"],
];

export const entries = Array.from({ length: 47 }, (_, i) => {
  const [name, sex] = people[i % people.length];
  const stillInside = i % 10 < 3;
  return {
    id: i + 1,
    name,
    sex,
    entry: "10:50 AM",
    exit: stillInside ? null : "11:10 AM",
    dwell: stillInside ? null : "00:20",
  };
});

export const alerts = [
  { id: 1, time: "March 03 2025 10:12", title: "Ahmad Entered", zone: "Zone A", severity: "High" },
  { id: 2, time: "March 03 2025 10:12", title: "Mathew Entered", zone: "Zone b", severity: "Medium" },
  { id: 3, time: "March 03 2025 10:12", title: "Rony Entered", zone: "Zone b", severity: "High" },
  { id: 4, time: "March 03 2025 10:12", title: "Rony Entered", zone: "Zone b", severity: "Low" },
  { id: 5, time: "March 03 2025 10:12", title: "Rony Entered", zone: "Zone b", severity: "Low" },
  { id: 6, time: "March 03 2025 10:12", title: "Rony Entered", zone: "Zone b", severity: "High" },
];

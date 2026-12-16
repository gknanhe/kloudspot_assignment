// Offset (in ms) of a time zone from UTC at a given instant. East of UTC = positive.
function tzOffset(ts, timeZone) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
      .formatToParts(new Date(ts))
      .map((x) => [x.type, x.value])
  );
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - Math.floor(ts / 1000) * 1000;
}

// Epoch ms of 00:00 on the given calendar day in the given time zone.
function startOfDayUtc(y, m, d, timeZone) {
  const guess = Date.UTC(y, m - 1, d); // midnight UTC of that date
  const first = guess - tzOffset(guess, timeZone);
  // second pass handles days where the offset changes (daylight saving)
  return guess - tzOffset(first, timeZone);
}

// daysAgo: 0 = today, 1 = yesterday, 2 = day before...
export function getRange(daysAgo = 0, timeZone = "UTC") {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .split("-")
    .map(Number);

  const fromUtc = startOfDayUtc(y, m, d - daysAgo, timeZone);
  const toUtc = startOfDayUtc(y, m, d - daysAgo + 1, timeZone) - 1;
  return { fromUtc, toUtc };
}
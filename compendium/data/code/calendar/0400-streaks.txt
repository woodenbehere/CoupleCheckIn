/* Day streak, best streak and number of finished check-ins */
// ---------- streaks ----------
function streaks() {
  const done = Object.keys(data)
    .filter(k => data[k] && data[k].closed)
    .sort();
  let best = 0,
    run = 0,
    prev = null;
  done.forEach(k => {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    best = Math.max(best, run);
    prev = k;
  });
  // current streak: ends today, or yesterday if today isn't finished yet
  let cur = 0;
  let k = todayKey();
  if (!(data[k] && data[k].closed)) k = addDays(k, -1);
  while (data[k] && data[k].closed) {
    cur++;
    k = addDays(k, -1);
  }
  return { cur, best, total: done.length };
}
function streakMessage() {
  const { cur } = streaks();
  return cur > 1 ? `Check-in done — ${cur} days in a row` : 'Check-in done — nice work';
}

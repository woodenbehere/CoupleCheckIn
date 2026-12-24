/* Drawing the month: one button per day, coloured by status */
// ---------- calendar ----------
let calY = new Date().getFullYear(),
  calM = new Date().getMonth();
let selected = null;
function renderCalendar() {
  const s = streaks();
  document.getElementById('statStreak').textContent = s.cur;
  document.getElementById('statBest').textContent = s.best;
  document.getElementById('statTotal').textContent = s.total;

  document.getElementById('monthLabel').textContent = `${MONTHS[calM]} ${calY}`;
  const now = new Date();
  document.getElementById('nextMonth').disabled =
    calY > now.getFullYear() || (calY === now.getFullYear() && calM >= now.getMonth());

  const grid = document.getElementById('calGrid');
  grid.innerHTML = '';
  DOW.forEach(d => {
    const h = document.createElement('div');
    h.className = 'cal-dow';
    h.textContent = d;
    grid.appendChild(h);
  });
  const first = new Date(calY, calM, 1).getDay();
  const days = new Date(calY, calM + 1, 0).getDate();
  for (let i = 0; i < first; i++) {
    const b = document.createElement('div');
    b.className = 'cal-day blank';
    grid.appendChild(b);
  }
  const t = todayKey();
  for (let d = 1; d <= days; d++) {
    const k = `${calY}-${pad(calM + 1)}-${pad(d)}`;
    const b = document.createElement('button');
    b.className = 'cal-day';
    b.textContent = d;
    if (k > t) {
      b.classList.add('future');
      b.disabled = true;
    } else {
      const st = status(k);
      if (st !== 'none') b.classList.add(st);
      b.addEventListener('click', () => {
        selected = k;
        renderCalendar();
        document.getElementById('reviewCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    if (k === t) b.classList.add('today');
    if (k === selected) b.classList.add('selected');
    b.setAttribute('aria-label', longDate(k));
    grid.appendChild(b);
  }
  renderReview();
}

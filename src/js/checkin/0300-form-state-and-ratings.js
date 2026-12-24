/* Which day is open, and the 1–10 rating buttons */
// ---------- check-in form ----------
let current = todayKey();
let editingFromCalendar = false;

// rating pills
const ratingDefs = [
  ['day.him', 'Him — my day'],
  ['connected.him', 'Him — how connected I feel'],
  ['day.her', 'Her — my day'],
  ['connected.her', 'Her — how connected I feel'],
];
const ratingsEl = document.getElementById('ratings');
ratingDefs.forEach(([field, label]) => {
  const row = document.createElement('div');
  row.className = 'rating-row';
  row.innerHTML = `<div class="rlabel">${label}</div><div class="pills" data-rating="${field}"></div>`;
  const pills = row.querySelector('.pills');
  for (let i = 1; i <= 10; i++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = i;
    b.dataset.val = i;
    b.addEventListener('click', () => {
      const entry = (data[current] ??= {});
      const now = get(entry, field);
      set(entry, field, now === i ? null : i); // tap again to clear
      commit();
      paintRatings();
    });
    pills.appendChild(b);
  }
  ratingsEl.appendChild(row);
});
function paintRatings() {
  const entry = data[current] || {};
  document.querySelectorAll('.pills').forEach(p => {
    const v = get(entry, p.dataset.rating);
    p.querySelectorAll('button').forEach(b => b.classList.toggle('on', Number(b.dataset.val) === v));
  });
}

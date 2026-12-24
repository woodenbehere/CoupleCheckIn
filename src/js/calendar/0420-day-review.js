/* Showing a day's answers under the calendar, and opening it to edit */
const esc = s =>
  String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function renderReview() {
  const card = document.getElementById('reviewCard');
  if (!selected) {
    card.hidden = true;
    return;
  }
  card.hidden = false;
  const e = data[selected];
  const body = document.getElementById('reviewBody');
  const ans = (who, v) => `<p class="ans"><b>${who}:</b> ${v || v === 0 ? esc(v) : '<span class="empty">—</span>'}</p>`;
  const pair = (title, path) =>
    `<h3>${title}</h3>${ans('Him', get(e, path + '.him'))}${ans('Her', get(e, path + '.her'))}`;
  if (!hasContent(e)) {
    body.innerHTML = `<h3>${longDate(selected)}</h3><p class="empty">No check-in saved for this day.</p>`;
    document.getElementById('editDayBtn').textContent = 'Fill in this day';
    return;
  }
  document.getElementById('editDayBtn').textContent = 'Edit this day';
  const rate = who => {
    const d = get(e, 'day.' + who),
      c = get(e, 'connected.' + who);
    return `Day ${d ?? '–'}/10 · Connected ${c ?? '–'}/10`;
  };
  body.innerHTML =
    `<h3 style="font-size:1.05rem">${longDate(selected)} ${e.closed ? '<span style="color:var(--done)">✓ Finished</span>' : '<span style="color:var(--muted);font-weight:400">(started)</span>'}</h3>` +
    pair('Appreciation', 'appreciation') +
    `<h3>Temperature</h3>${ans('Him', rate('him'))}${ans('Her', rate('her'))}` +
    pair('High', 'high') +
    pair('Low', 'low') +
    pair('One small need', 'need') +
    pair('Clear the air', 'repair') +
    (e.bigTopic ? `<h3>Bigger issue to talk through</h3><p class="ans">${esc(e.bigTopic)}</p>` : '') +
    pair('Looking forward to', 'ahead') +
    (e.plans ? `<h3>Plans</h3><p class="ans">${esc(e.plans)}</p>` : '');
}
document.getElementById('editDayBtn').addEventListener('click', () => {
  if (!selected) return;
  current = selected;
  editingFromCalendar = true;
  loadForm();
  show('checkin');
});
document.getElementById('prevMonth').addEventListener('click', () => {
  calM--;
  if (calM < 0) {
    calM = 11;
    calY--;
  }
  selected = null;
  renderCalendar();
});
document.getElementById('nextMonth').addEventListener('click', () => {
  calM++;
  if (calM > 11) {
    calM = 0;
    calY++;
  }
  selected = null;
  renderCalendar();
});

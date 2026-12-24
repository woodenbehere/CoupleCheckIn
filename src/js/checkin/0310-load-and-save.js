/* Filling the form from a saved day, and saving as you type */
const fields = document.querySelectorAll('#view-checkin [data-field]');
function loadForm() {
  const entry = data[current] || {};
  fields.forEach(el => {
    const v = get(entry, el.dataset.field);
    if (el.type === 'checkbox') el.checked = !!v;
    else el.value = v || '';
  });
  paintRatings();
  const t = todayKey();
  const label =
    current === t
      ? 'Today'
      : current === addDays(t, -1)
        ? 'Yesterday'
        : fromKey(current).toLocaleDateString(undefined, { weekday: 'long' });
  document.getElementById('dateLabel').innerHTML =
    `${label}<small>${fromKey(current).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</small>`;
  document.getElementById('nextDay').disabled = current >= t;
  paintDone();
  const e = data[current];
  document.getElementById('savedNote').textContent =
    e && e.updated
      ? 'Saved ' +
        new Date(e.updated).toLocaleString(undefined, {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        })
      : 'Answers save automatically';
}
function paintDone() {
  document.getElementById('doneCard').classList.toggle('complete', !!(data[current] && data[current].closed));
}
function commit() {
  const entry = data[current];
  if (entry) {
    if (hasContent(entry)) entry.updated = Date.now();
    else delete data[current];
  }
  if (saveAll()) {
    const e = data[current];
    document.getElementById('savedNote').textContent = e ? 'Saved' : 'Answers save automatically';
  }
}
let typingTimer;
fields.forEach(el => {
  const handler = () => {
    const entry = (data[current] ??= {});
    const v = el.type === 'checkbox' ? el.checked : el.value;
    set(entry, el.dataset.field, v);
    if (el.type === 'checkbox') {
      commit();
      paintDone();
      if (el.dataset.field === 'closed' && el.checked) toast(streakMessage());
    } else {
      clearTimeout(typingTimer);
      typingTimer = setTimeout(commit, 350);
    }
  };
  el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', handler);
});
window.addEventListener('pagehide', () => {
  clearTimeout(typingTimer);
  commit();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearTimeout(typingTimer);
    commit();
  }
});

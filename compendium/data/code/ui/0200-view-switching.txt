/* The three tabs: Check-In, Calendar and More */
// ---------- view switching ----------
const views = { checkin: 'view-checkin', calendar: 'view-calendar', more: 'view-more' };
function show(name) {
  Object.entries(views).forEach(([n, id]) => document.getElementById(id).classList.toggle('active', n === name));
  document.querySelectorAll('nav.tabs button').forEach(b => b.classList.toggle('on', b.dataset.view === name));
  if (name === 'calendar') renderCalendar();
  window.scrollTo(0, 0);
}
document.querySelectorAll('nav.tabs button').forEach(b =>
  b.addEventListener('click', () => {
    if (b.dataset.view === 'checkin' && current !== todayKey() && !editingFromCalendar) current = todayKey();
    editingFromCalendar = false;
    if (b.dataset.view === 'checkin') loadForm();
    show(b.dataset.view);
  })
);

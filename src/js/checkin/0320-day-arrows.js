/* The arrows that step to the previous or next day */
document.getElementById('prevDay').addEventListener('click', () => {
  commit();
  current = addDays(current, -1);
  loadForm();
});
document.getElementById('nextDay').addEventListener('click', () => {
  if (current >= todayKey()) return;
  commit();
  current = addDays(current, 1);
  loadForm();
});

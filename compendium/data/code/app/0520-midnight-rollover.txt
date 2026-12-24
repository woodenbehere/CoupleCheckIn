/* Moving to the new day if the app stays open past midnight */
// roll over to the new day if the app stays open past midnight
let lastToday = todayKey();
setInterval(() => {
  const t = todayKey();
  if (t !== lastToday) {
    if (current === lastToday) {
      current = t;
      loadForm();
    }
    lastToday = t;
  }
}, 60000);

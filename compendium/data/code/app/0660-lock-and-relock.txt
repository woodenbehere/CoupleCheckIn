/* Locking now, and locking again after leaving the app */
function unlockUI() {
  document.documentElement.classList.remove('locked');
}
function lockNow() {
  if (!pinCfg()) return;
  document.documentElement.classList.add('locked');
  clearTimeout(typingTimer);
  commit();
  openPad('unlock', { title: 'Enter PIN' });
}

// relock after leaving the app
let hiddenAt = null;
document.addEventListener('visibilitychange', () => {
  const cfg = pinCfg();
  if (!cfg) return;
  if (document.hidden) {
    hiddenAt = Date.now();
    if (!cfg.lockAfter) document.documentElement.classList.add('locked'); // hide from app switcher
  } else if (hiddenAt !== null) {
    const away = Date.now() - hiddenAt;
    hiddenAt = null;
    if (away >= (cfg.lockAfter || 0) && !(lockEl.classList.contains('open') && mode === 'unlock')) lockNow();
    else if (!lockEl.classList.contains('open')) unlockUI();
  }
});

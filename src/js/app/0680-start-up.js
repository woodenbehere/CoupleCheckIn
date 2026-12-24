/* Start-up: fill today's form, ask for the PIN, register the service worker */
loadForm();
if (pinCfg()) openPad('unlock', { title: 'Enter PIN' });
else unlockUI();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

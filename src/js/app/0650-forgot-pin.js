/* Forgot PIN: reset the app */
forgotBtn.addEventListener('click', () => {
  if (
    !confirm(
      'Forgot your PIN?\n\nThe only way back in is to reset the app, which deletes every saved check-in on this phone. If you have a backup file you can restore it afterward.\n\nReset the app?'
    )
  )
    return;
  if (!confirm('Are you sure? This deletes all check-ins and cannot be undone.')) return;
  data = {};
  saveAll();
  writePin(null);
  try {
    localStorage.removeItem(TRIES_KEY);
  } catch {}
  closePad();
  unlockUI();
  loadForm();
  renderPinSettings();
  toast('App reset — PIN removed');
});

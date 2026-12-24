/* The PIN lock card on the More tab */
// settings card
const lockAfterSel = document.getElementById('lockAfter');
function renderPinSettings() {
  const cfg = pinCfg();
  document.getElementById('pinOffControls').hidden = !!cfg;
  document.getElementById('pinOnControls').hidden = !cfg;
  document.getElementById('pinStatus').textContent = cfg
    ? 'On. The app asks for your PIN when it opens.'
    : 'Off. Set a 4-digit PIN so the app asks for it every time it’s opened.';
  if (cfg) lockAfterSel.value = String(cfg.lockAfter || 0);
}
document
  .getElementById('setPinBtn')
  .addEventListener('click', () =>
    openPad('new1', { title: 'Choose a PIN', msg: 'Pick 4 digits you’ll both remember' })
  );
document
  .getElementById('changePinBtn')
  .addEventListener('click', () =>
    openPad('verify', {
      title: 'Current PIN',
      msg: 'Enter your current PIN first',
      onOk: () => openPad('new1', { title: 'Choose a new PIN', msg: 'Pick 4 new digits' }),
    })
  );
document.getElementById('removePinBtn').addEventListener('click', () =>
  openPad('verify', {
    title: 'Current PIN',
    msg: 'Enter your PIN to turn the lock off',
    onOk: () => {
      writePin(null);
      renderPinSettings();
      toast('PIN turned off');
    },
  })
);
document.getElementById('lockNowBtn').addEventListener('click', lockNow);
lockAfterSel.addEventListener('change', () => {
  const cfg = pinCfg();
  if (!cfg) return;
  cfg.lockAfter = Number(lockAfterSel.value);
  writePin(cfg);
});
renderPinSettings();

/* Opening and closing the PIN pad in each of its modes */
function openPad(m, opts = {}) {
  mode = m;
  entry = '';
  onOk = opts.onOk || null;
  paintDots();
  titleEl.textContent = opts.title || 'Enter PIN';
  setMsg(opts.msg || '');
  cancelBtn.hidden = m === 'unlock';
  forgotBtn.hidden = !(m === 'unlock' || m === 'verify');
  lockEl.classList.add('open');
  if (m === 'unlock' || m === 'verify') showCooldown();
  else keypad.querySelectorAll('button').forEach(b => (b.disabled = false));
}
function closePad() {
  lockEl.classList.remove('open');
  clearInterval(cooldownTimer);
  mode = null;
  entry = '';
}
cancelBtn.addEventListener('click', () => {
  closePad();
  renderPinSettings();
});

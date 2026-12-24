/* The PIN pad: its buttons, dots and messages */
// mode: 'unlock' | 'verify' (then onOk) | 'new1' | 'new2'
let mode = null,
  entry = '',
  firstPin = '',
  onOk = null,
  busy = false;

const keypad = document.getElementById('keypad');
['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].forEach(k => {
  const b = document.createElement('button');
  b.type = 'button';
  if (k === '') {
    b.style.visibility = 'hidden';
  } else if (k === '⌫') {
    b.className = 'txt';
    b.textContent = 'Delete';
    b.setAttribute('aria-label', 'Delete');
    b.addEventListener('click', () => press('del'));
  } else {
    b.textContent = k;
    b.addEventListener('click', () => press(k));
  }
  keypad.appendChild(b);
});
document.addEventListener('keydown', e => {
  if (!lockEl.classList.contains('open')) return;
  if (/^[0-9]$/.test(e.key)) press(e.key);
  else if (e.key === 'Backspace') press('del');
});

function paintDots() {
  dotsEl.querySelectorAll('span').forEach((s, i) => s.classList.toggle('on', i < entry.length));
}
function setMsg(t, err) {
  msgEl.textContent = t || '';
  msgEl.classList.toggle('err', !!err);
}
function fail(t) {
  entry = '';
  paintDots();
  setMsg(t, true);
  dotsEl.classList.remove('shake');
  void dotsEl.offsetWidth;
  dotsEl.classList.add('shake');
  if (navigator.vibrate) navigator.vibrate(120);
}

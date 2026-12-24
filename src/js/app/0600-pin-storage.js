/* Where the PIN lives: salted SHA-256 hash in localStorage */
// ---------- PIN lock ----------
const PIN_KEY = 'dailyCouplesCheckin.pin';
const TRIES_KEY = 'dailyCouplesCheckin.pinTries';
const PIN_LEN = 4;
const lockEl = document.getElementById('lock');
const dotsEl = document.getElementById('dots');
const msgEl = document.getElementById('lockMsg');
const titleEl = document.getElementById('lockTitle');
const cancelBtn = document.getElementById('lockCancel');
const forgotBtn = document.getElementById('lockForgot');

const readJSON = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) || d;
  } catch {
    return d;
  }
};
const pinCfg = () => readJSON(PIN_KEY, null);
const writePin = cfg => {
  try {
    cfg ? localStorage.setItem(PIN_KEY, JSON.stringify(cfg)) : localStorage.removeItem(PIN_KEY);
  } catch {}
};

async function hashPin(pin, salt) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pin));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const newSalt = () =>
  [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');

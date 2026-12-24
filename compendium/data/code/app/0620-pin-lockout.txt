/* Waiting after too many wrong PINs */
function lockedOutFor() {
  const t = readJSON(TRIES_KEY, { n: 0, until: 0 });
  return Math.max(0, t.until - Date.now());
}
let cooldownTimer;
function showCooldown() {
  clearInterval(cooldownTimer);
  const tick = () => {
    const ms = lockedOutFor();
    keypad.querySelectorAll('button').forEach(b => (b.disabled = ms > 0));
    if (ms > 0) setMsg(`Too many tries. Wait ${Math.ceil(ms / 1000)}s`, true);
    else {
      clearInterval(cooldownTimer);
      setMsg('');
    }
  };
  tick();
  cooldownTimer = setInterval(tick, 500);
}

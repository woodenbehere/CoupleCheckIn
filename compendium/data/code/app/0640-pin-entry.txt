/* What happens when the fourth digit is entered */
async function press(k) {
  if (!mode || busy) return;
  if (k === 'del') {
    entry = entry.slice(0, -1);
    paintDots();
    return;
  }
  if (entry.length >= PIN_LEN) return;
  entry += k;
  paintDots();
  if (entry.length < PIN_LEN) return;

  busy = true;
  await new Promise(r => setTimeout(r, 120)); // let the last dot show
  try {
    if (mode === 'unlock' || mode === 'verify') {
      if (lockedOutFor() > 0) {
        entry = '';
        paintDots();
        return;
      }
      const cfg = pinCfg();
      if (!cfg) {
        closePad();
        unlockUI();
        return;
      }
      const ok = (await hashPin(entry, cfg.salt)) === cfg.hash;
      if (ok) {
        try {
          localStorage.removeItem(TRIES_KEY);
        } catch {}
        if (mode === 'unlock') {
          closePad();
          unlockUI();
        } else {
          const cb = onOk;
          closePad();
          cb && cb();
        }
      } else {
        const t = readJSON(TRIES_KEY, { n: 0, until: 0 });
        t.n += 1;
        if (t.n >= 5) {
          t.until = Date.now() + 30000 * Math.pow(2, Math.min(t.n - 5, 5));
        }
        try {
          localStorage.setItem(TRIES_KEY, JSON.stringify(t));
        } catch {}
        if (t.until > Date.now()) {
          entry = '';
          paintDots();
          showCooldown();
        } else fail(`Wrong PIN. ${5 - t.n} ${5 - t.n === 1 ? 'try' : 'tries'} left before a short wait.`);
      }
    } else if (mode === 'new1') {
      firstPin = entry;
      openPad('new2', { title: 'Confirm PIN', msg: 'Enter the same 4 digits again' });
    } else if (mode === 'new2') {
      if (entry !== firstPin) {
        firstPin = '';
        mode = 'new1';
        titleEl.textContent = 'Choose a PIN';
        fail("PINs didn't match. Start again.");
        return;
      }
      const salt = newSalt();
      const prev = pinCfg();
      writePin({ salt, hash: await hashPin(entry, salt), lockAfter: prev ? prev.lockAfter : 0 });
      firstPin = '';
      closePad();
      renderPinSettings();
      toast('PIN set');
    }
  } finally {
    busy = false;
  }
}

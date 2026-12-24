---
title: The PIN lock
summary: An optional 4-digit PIN: how it's set and checked, when it locks again, the waits after wrong tries, and what it does and doesn't protect.
---
The PIN is off until you set one on the More tab. Then the app asks for it every time it opens, and again after you've been away.

!shot 390-light-7-pin | The PIN pad

## One pad, four jobs

The same pad ([[app/0610-pin-keypad.js]]) does everything, in a different **mode** each time ([[openPad]]):

| Mode | When | After the fourth digit |
|---|---|---|
| `unlock` | the app opens, or comes back after being away | right: the app shows; wrong: shake, and maybe a wait |
| `verify` | **Change PIN** or **Turn off PIN** | right: on to the next step |
| `new1` | **Set a PIN**, first time | ask for it again |
| `new2` | the second time | match: saved; no match: start again |

Everything happens in [[press]], on the fourth digit.

## What's saved

Not the PIN. When a PIN is set, a random **salt** is made ([[newSalt]]), and what's saved is the SHA-256 **hash** of the salt and the PIN ([[hashPin]]). To check a PIN, it's hashed the same way and compared. So the PIN can't be read back out of the phone, which is also why a forgotten PIN can't be shown: **Forgot PIN?** can only reset the app, deleting every check-in ([[app/0650-forgot-pin.js]]).

```try
id: salted-hash
title: What's saved for a PIN
kind: logic
show: hashPin, newSalt
inputs: PIN 1234 = '1234' | PIN 1235 = '1235'
ideas: Switch between the two PINs: one digit apart, completely different hashes | Use `salt1` for both lines, and the same PIN gives the same hash | Change `':'` to `''` in the line that builds `text`, as if hashPin had no colon, and every saved PIN would stop matching
---
// The browser's crypto.subtle (used by hashPin) answers later, which a live example can't wait for,
// so this is a small copy of the same SHA-256. It gives exactly what hashPin saves.
function sha256(str) {
  const K = [], H = [];
  for (let n = 2, c = 0; c < 64; n++) {
    if ([...Array(n).keys()].slice(2).some(d => n % d === 0)) continue;
    if (c < 8) H[c] = (Math.pow(n, 1 / 2) % 1) * 2 ** 32 | 0;
    K[c++] = (Math.pow(n, 1 / 3) % 1) * 2 ** 32 | 0;
  }
  const b = [...new TextEncoder().encode(str)], l = b.length * 8;
  b.push(0x80); while (b.length % 64 !== 56) b.push(0);
  for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
  const r = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < b.length; o += 64) {
    const w = [];
    for (let i = 0; i < 64; i++) w[i] = i < 16 ? (b[o + 4 * i] << 24) | (b[o + 4 * i + 1] << 16) | (b[o + 4 * i + 2] << 8) | b[o + 4 * i + 3]
      : (r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10)) + w[i - 7] + (r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3)) + w[i - 16] | 0;
    let [a, bb, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i] | 0;
      const t2 = (r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c)) | 0;
      [h, g, f, e, d, c, bb, a] = [g, f, e, d + t1 | 0, c, bb, a, t1 + t2 | 0];
    }
    [a, bb, c, d, e, f, g, h].forEach((v, i) => (H[i] = H[i] + v | 0));
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}
const salt1 = newSalt(), salt2 = newSalt();
const rows = [salt1, salt2].map(salt => { const text = salt + ':' + input; return [salt, sha256(text)]; });
table(rows, ['Salt (made fresh)', 'Hash saved for PIN ' + input]);
print('Check: SHA-256 of "abc" is ' + sha256('abc').slice(0, 16) + '… (the standard answer starts ba7816bf8f01cfea).');
```

## Wrong tries

Four wrong tries just shake the dots. From the fifth, each wrong try starts a wait that doubles, up to 16 minutes ([[press]], [[app/0620-pin-lockout.js]]). The count is saved, so closing the app doesn't skip a wait, and it goes back to zero after a right PIN.

```try
id: pin-waits
title: How long it would take to guess the PIN on the pad
kind: logic
inputs: Average guess = 5000 | Unlucky = 9999 | Lucky = 20
ideas: Make the first wait 5 seconds instead of 30: change `30000` | Allow 3 free tries instead of 4: change both `5`s to `4` | Cap the doubling higher: change `Math.min(n - 5, 5)` to `Math.min(n - 5, 8)`
---
// the waits from press(): no wait for tries 1–4, then 30 s doubling, capped at 16 minutes
const waitAfter = n => (n >= 5 ? 30000 * Math.pow(2, Math.min(n - 5, 5)) : 0);
table([1, 4, 5, 6, 7, 8, 9, 10, 50].map(n => [n, waitAfter(n) / 1000 + ' s']), ['Wrong try', 'Then wait']);
let ms = 0;
for (let n = 1; n < input; n++) ms += 2000 + waitAfter(n);   // about 2 s to type each guess
print(`Trying ${input} wrong PINs first: about ${(ms / 86400000).toFixed(1)} days at the pad.`);
```

Someone holding the phone would need months of tapping, unless they guess early. But that's on the pad. Someone who has the phone unlocked and copies the saved salt and hash can try all 10,000 PINs on a computer in well under a second; the salt only stops a ready-made lookup table.

## Locking again

[[app/0660-lock-and-relock.js]] watches for the app being hidden (switching apps, the screen going off). The **Lock again after** setting chooses how long you can be away: right away, 1, 5 or 15 minutes. With **right away**, the content is hidden the moment the app is left, so the phone's app switcher shows a blank page. When the app first opens, a two-line script in the page's head hides the content before anything is drawn, so answers never flash on screen behind the pad.

## What it protects

The PIN keeps the app closed to someone who picks up the phone. It doesn't encrypt the check-ins: they're stored as plain text in the browser, where someone with the phone unlocked and some technical knowledge could read them. And a backup file isn't protected by the PIN at all.

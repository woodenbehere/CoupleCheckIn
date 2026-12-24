/* Saved check-ins: the storage key, month and weekday names, loading and saving */
const KEY = 'dailyCouplesCheckin.v1';
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// ---------- storage ----------
function loadAll() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}
/** @type {CheckIns} */
let data = loadAll();
function saveAll() {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    toast('Could not save on this device');
    return false;
  }
}

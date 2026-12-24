/* Reading and writing answers by path, and whether a day is started or finished */
// ---------- entry helpers ----------
const get = (obj, path) => path.split('.').reduce((o, p) => (o == null ? undefined : o[p]), obj);
function set(obj, path, val) {
  const parts = path.split('.');
  let o = obj;
  for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]] ??= {};
  o[parts[parts.length - 1]] = val;
}
function hasContent(entry) {
  if (!entry) return false;
  const walk = v => {
    if (v == null || v === false || v === '') return false;
    if (typeof v === 'object') return Object.entries(v).some(([k, x]) => k !== 'updated' && walk(x));
    return true;
  };
  return walk(entry);
}
const status = k => {
  const e = data[k];
  if (e && e.closed) return 'complete';
  if (hasContent(e)) return 'partial';
  return 'none';
};

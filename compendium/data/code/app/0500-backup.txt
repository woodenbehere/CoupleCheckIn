/* Download backup, restore from backup, delete all check-ins */
// ---------- backup ----------
document.getElementById('exportBtn').addEventListener('click', () => {
  const blob = new Blob(
    [
      JSON.stringify(
        { app: 'daily-couples-checkin', version: 1, exported: new Date().toISOString(), entries: data },
        null,
        2
      ),
    ],
    { type: 'application/json' }
  );
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `couples-checkin-backup-${todayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
const importFile = document.getElementById('importFile');
document.getElementById('importBtn').addEventListener('click', () => importFile.click());
importFile.addEventListener('change', async () => {
  const f = importFile.files[0];
  if (!f) return;
  try {
    const parsed = JSON.parse(await f.text());
    const entries = parsed.entries || parsed;
    if (typeof entries !== 'object' || Array.isArray(entries)) throw new Error();
    const n = Object.keys(entries).filter(k => /^\d{4}-\d{2}-\d{2}$/.test(k)).length;
    if (!confirm(`Restore ${n} day(s) from this backup? Days in the backup will replace the same days on this phone.`))
      return;
    Object.entries(entries).forEach(([k, v]) => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k)) data[k] = v;
    });
    saveAll();
    loadForm();
    toast(`Restored ${n} day(s)`);
  } catch {
    toast('That file is not a valid backup');
  }
  importFile.value = '';
});
document.getElementById('clearBtn').addEventListener('click', () => {
  if (!confirm('Delete every saved check-in on this phone? This cannot be undone.')) return;
  data = {};
  saveAll();
  loadForm();
  toast('All check-ins deleted');
});

var { getData, clearAndSet, mergeData } = window.DatabaseAPI;

function validateBackup(data) {
  if (!data || data.app !== 'SuiviConsommations' || data.version !== 1) throw new Error('Format ou version de sauvegarde incompatible');
  if (!Array.isArray(data.categories) || !Array.isArray(data.readings)) throw new Error('Structure de sauvegarde invalide');
  const ids = new Set();
  data.categories.forEach(c => {
    if (!c.id || typeof c.name !== 'string' || typeof c.unit !== 'string' || typeof c.color !== 'string' || typeof c.active !== 'boolean') throw new Error('Une catégorie est invalide');
    if (ids.has(c.id)) throw new Error('Identifiants de catégories en double');
    ids.add(c.id);
  });
  const readingIds = new Set();
  data.readings.forEach(r => {
    if (!r.id || !ids.has(r.categoryId) || !/^\d{4}-\d{2}-\d{2}$/.test(r.date) || !Number.isFinite(r.value) || r.value < 0) throw new Error('Un relevé est invalide');
    if (readingIds.has(r.id)) throw new Error('Identifiants de relevés en double');
    readingIds.add(r.id);
  });
  return data;
}

async function exportBackup() {
  const data = await getData();
  const payload = { app: 'SuiviConsommations', version: 1, exportedAt: new Date().toISOString(), categories: data.categories, readings: data.readings };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `suivi-consommations-${new Date().toISOString().slice(0, 10)}.json`;
  link.style.display = 'none';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function importBackup(file, mode) {
  const text = await file.text();
  let parsed;
  try { parsed = JSON.parse(text); } catch { throw new Error('Le fichier ne contient pas du JSON valide'); }
  const valid = validateBackup(parsed);
  if (mode === 'replace') await clearAndSet(valid);
  else await mergeData(valid);
  return valid;
}

window.BackupAPI = { validateBackup, exportBackup, importBackup };

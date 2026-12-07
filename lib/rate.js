import site from '../data/site.json';
// EUR -> ALL, refreshed daily from a free public API; falls back to site.json "lekRate"
export async function getLekRate() {
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/EUR', { next: { revalidate: 86400 } });
    if (r.ok) { const d = await r.json(); const v = d?.rates?.ALL; if (v > 50 && v < 200) return v; }
  } catch (e) {}
  return site.lekRate;
}

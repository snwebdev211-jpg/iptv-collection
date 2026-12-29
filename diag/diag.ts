import { loadChannels } from '../src/lib.js';
import { monitorEventLoopDelay } from 'node:perf_hooks';
const conc = Number(process.env.CONCURRENCY), max = 75_000, t0 = Date.now();
const all = await loadChannels();
const list = process.env.HTTPS_ONLY ? all.filter((c) => c.url.startsWith('https:')) : all;
const lag = monitorEventLoopDelay({ resolution: 20 }); lag.enable();
const buckets: Record<string, Record<string, number>> = {};
let i = 0;
async function one(url: string, h: Record<string, string>) {
  for (let d = 0; d < 3; d++) {
    const res = await fetch(url, { headers: h, signal: AbortSignal.timeout(8000) });
    if (!res.ok || !res.body) { await res.body?.cancel(); return `http ${res.status}`; }
    const type = res.headers.get('content-type')?.toLowerCase() ?? '';
    if (d < 2 && (type.includes('mpegurl') || new URL(res.url).pathname.endsWith('.m3u8'))) {
      const next = (await res.text()).split('\n').map((l) => l.trim()).find((l) => l && !l.startsWith('#'));
      if (!next) return 'no next'; url = new URL(next, res.url).href; continue;
    }
    const r = res.body.getReader(); await r.read(); await r.cancel(); return 'OK';
  }
  return 'deep';
}
await Promise.race([new Promise((r) => setTimeout(r, max)), Promise.all(Array.from({ length: conc }, async () => {
  while (i < list.length && Date.now() - t0 < max) {
    const c = list[i++]; const h: Record<string, string> = { Origin: 'https://iptv-collection.vercel.app' };
    if (c.referrer) h.Referer = c.referrer; if (c.userAgent) h['User-Agent'] = c.userAgent;
    let r: string; try { r = await one(c.url, h); } catch (e: any) { const x = e.cause; r = `${e.name}/${x?.code ?? x?.name ?? ''} ${(x?.errors?.[0]?.code ?? x?.message ?? e.message).slice(0, 60)}`; }
    const b = `${c.url.split(':')[0]} ${Math.floor((Date.now() - t0) / 15000) * 15}s`;
    (buckets[b] ??= {})[r] = (buckets[b][r] ?? 0) + 1;
  }
}))]);
console.log(`RESULT ${process.env.NAME} tried ${i} of ${list.length}, loop lag ms mean ${(lag.mean / 1e6).toFixed(0)} p99 ${(lag.percentile(99) / 1e6).toFixed(0)} max ${(lag.max / 1e6).toFixed(0)}, rss ${(process.memoryUsage().rss / 1e6).toFixed(0)}MB`);
for (const k of Object.keys(buckets).sort()) console.log('RESULT', k, JSON.stringify(Object.fromEntries(Object.entries(buckets[k]).sort((a, b) => b[1] - a[1]).slice(0, 8))));
process.exit(0);

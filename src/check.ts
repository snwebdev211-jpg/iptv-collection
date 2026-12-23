import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { Channel, loadChannels, readJson, Result, Status } from './lib.js';

export async function probe(c: Channel, timeout = 8_000): Promise<{ result: Result; web: boolean }> {
  const headers: Record<string, string> = { Origin: 'https://iptv-collection.vercel.app' };
  if (c.referrer) headers.Referer = c.referrer;
  if (c.userAgent) headers['User-Agent'] = c.userAgent;
  const dead = { result: 'offline' as Result, web: false };
  let url = c.url;
  let web = !c.referrer && !c.userAgent;
  try {
    // Follow master playlist, media playlist, then a real video segment
    for (let depth = 0; depth < 3; depth++) {
      const res = await fetch(url, { headers, signal: AbortSignal.timeout(timeout) });
      if ([401, 403, 429, 451].includes(res.status)) { await res.body?.cancel(); return { result: 'restricted', web: false }; }
      if (!res.ok || !res.body) { await res.body?.cancel(); return dead; }
      web &&= res.url.startsWith('https:') && !!res.headers.get('access-control-allow-origin');
      const type = res.headers.get('content-type')?.toLowerCase() ?? '';
      if (depth < 2 && (type.includes('mpegurl') || new URL(res.url).pathname.endsWith('.m3u8'))) {
        const text = (await res.text()).trim();
        const next = text.split('\n').map((l) => l.trim()).find((l) => l && !l.startsWith('#'));
        if (!text.startsWith('#EXTM3U') || !next) return dead;
        url = new URL(next, res.url).href;
        continue;
      }
      const reader = res.body.getReader();
      const { value } = await reader.read();
      await reader.cancel();
      if (!value?.length || type.includes('text/html')) return dead;
      return { result: 'online', web: web && depth > 0 };
    }
    return dead;
  } catch {
    return dead;
  }
}

async function main() {
  const channels = await loadChannels();
  const old = await readJson<Status>('data/status.json', {});
  const status: Status = {};
  const count: Record<Result, number> = { online: 0, restricted: 0, offline: 0 };
  let next = 0;
  await Promise.all(Array.from({ length: Number(process.env.CONCURRENCY) || 150 }, async () => {
    while (next < channels.length) {
      const c = channels[next++];
      const { result, web } = await probe(c);
      count[result]++;
      status[c.url] = { result, web, checked: new Date().toISOString(), fails: result === 'offline' ? (old[c.url]?.fails ?? 0) + 1 : 0 };
    }
  }));
  await mkdir('data', { recursive: true });
  await writeFile('data/status.json', JSON.stringify(status, null, 1));
  console.log(`Checked ${channels.length}:`, count);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) { await main(); process.exit(0); }

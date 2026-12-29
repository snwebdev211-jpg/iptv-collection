import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { Channel, loadChannels, readJson, Result, Status } from './lib.js';

type Probe = { result: Result; web: boolean; timedOut?: boolean };

export async function probe(c: Channel, timeout = 8_000): Promise<Probe> {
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
  } catch (e) {
    return { ...dead, timedOut: (e as Error).name === 'TimeoutError' };
  }
}

/** Probes every channel, then gives those that timed out a second, gentler try. */
export async function checkAll(channels: Channel[], concurrency: number, run: (c: Channel, timeout?: number) => Promise<Probe> = probe) {
  const results = new Map<string, Probe>();
  const pass = async (list: Channel[], workers: number, timeout?: number) => {
    let next = 0;
    await Promise.all(Array.from({ length: workers }, async () => {
      while (next < list.length) {
        const c = list[next++];
        results.set(c.url, await run(c, timeout));
      }
    }));
  };
  await pass(channels, concurrency);
  const slow = channels.filter((c) => results.get(c.url)!.timedOut);
  console.log(`Retrying ${slow.length} streams that timed out`);
  await pass(slow, Math.min(concurrency, 30), 12_000);
  return results;
}

/** A healthy check finds about three in four streams online. Far fewer means the check failed, not the channels. */
export function assertHealthy(online: number, total: number, min = 0.4) {
  if (total >= 100 && online / total < min)
    throw new Error(`Only ${online} of ${total} streams passed. The check itself has probably failed, so nothing will be published. Try a lower CONCURRENCY.`);
}

async function main() {
  const channels = await loadChannels();
  const old = await readJson<Status>('data/status.json', {});
  const status: Status = {};
  const count: Record<Result, number> = { online: 0, restricted: 0, offline: 0 };
  for (const [url, { result, web }] of await checkAll(channels, Number(process.env.CONCURRENCY) || 150)) {
    count[result]++;
    status[url] = { result, web, checked: new Date().toISOString(), fails: result === 'offline' ? (old[url]?.fails ?? 0) + 1 : 0 };
  }
  console.log(`Checked ${channels.length}:`, count);
  assertHealthy(count.online, channels.length);
  await mkdir('data', { recursive: true });
  await writeFile('data/status.json', JSON.stringify(status, null, 1));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) { await main(); process.exit(0); }

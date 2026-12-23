// Imports public stream data from the iptv-org API into sources/iptv-org.json
import { writeFile } from 'node:fs/promises';
import { normalize } from './lib.js';

async function get<T>(name: string): Promise<T[]> {
  const res = await fetch(`https://iptv-org.github.io/api/${name}.json`, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  return (await res.json()) as T[];
}

const [streams, channels, logos, blocked, feeds] = await Promise.all([
  get<{ channel: string | null; title: string; url: string; referrer: string | null; user_agent: string | null }>('streams'),
  get<{ id: string; name: string; country: string; categories: string[]; is_nsfw: boolean; closed: string | null }>('channels'),
  get<{ channel: string; url: string }>('logos'),
  get<{ channel: string }>('blocklist'),
  get<{ channel: string; languages: string[] }>('feeds'),
]);

const tamil = new Set(feeds.filter((f) => f.languages.includes('tam')).map((f) => f.channel));
const info = new Map(channels.map((c) => [c.id, c]));
const logo = new Map(logos.map((l) => [l.channel, l.url]));
const deny = new Set(blocked.map((b) => b.channel));

// Only streams matched to a known channel, so the adult and takedown filters can apply
const out = streams.flatMap((s) => {
  const c = s.channel ? info.get(s.channel) : undefined;
  if (!c || c.is_nsfw || c.closed || deny.has(c.id)) return [];
  const n = normalize({
    id: c.id, name: c.name, url: s.url, country: c.country, categories: tamil.has(c.id) ? [...c.categories, 'tamil'] : c.categories,
    logo: logo.get(c.id), referrer: s.referrer ?? undefined, userAgent: s.user_agent ?? undefined,
  });
  return n ? [n] : [];
});

if (!out.length) throw new Error('Import returned no channels; keeping the existing file');
await writeFile('sources/iptv-org.json', JSON.stringify(out, null, 1));
console.log(`Imported ${out.length} streams`);

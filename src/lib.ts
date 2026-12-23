import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

export interface Channel {
  id: string;
  name: string;
  url: string;
  country: string; // two-letter code, or "xx" if unknown
  categories: string[];
  logo?: string;
  referrer?: string;
  userAgent?: string;
  web?: boolean;
}
export type Status = Record<string, { fails: number; checked: string; result: Result; web?: boolean }>;
export type Result = 'online' | 'restricted' | 'offline';

export const MAX_FAILS = 3;

export async function readJson<T>(path: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await readFile(path, 'utf8')) as T;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return fallback;
    throw new Error(`Cannot read ${path}: ${(e as Error).message}`);
  }
}

const clean = (s = '') => s.replace(/[\r\n"]+/g, ' ').trim();
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function normalize(c: Partial<Channel>): Channel | null {
  const url = c.url?.trim() ?? '';
  const name = clean(c.name);
  if (!name || !/^https?:\/\/[^\s"]+$/i.test(url)) return null;
  const country = c.country?.toLowerCase() ?? '';
  return {
    id: clean(c.id) || slug(name),
    name,
    url,
    country: /^[a-z]{2}$/.test(country) ? country : 'xx',
    categories: (c.categories ?? []).map(slug).filter(Boolean),
    logo: clean(c.logo) || undefined,
    referrer: clean(c.referrer) || undefined,
    userAgent: clean(c.userAgent) || undefined,
  };
}

/** Loads every sources/*.json, drops invalid, blocked and duplicate URLs. manual.json wins. */
export async function loadChannels(dir = 'sources', blockFile = 'blocklist.json'): Promise<Channel[]> {
  const block = await readJson(blockFile, { channels: [] as string[], urls: [] as string[] });
  const files = (await readdir(dir)).filter((f) => f.endsWith('.json'));
  files.sort((a, b) => Number(b === 'manual.json') - Number(a === 'manual.json') || a.localeCompare(b));
  const byUrl = new Map<string, Channel>();
  for (const file of files) {
    for (const raw of await readJson<Partial<Channel>[]>(join(dir, file), [])) {
      const c = normalize(raw);
      if (!c) { console.warn(`Skipped invalid entry in ${file}: ${raw.name ?? '(no name)'}`); continue; }
      if (block.channels.includes(c.id) || block.urls.includes(c.url)) continue;
      if (!byUrl.has(c.url)) byUrl.set(c.url, c);
    }
  }
  return [...byUrl.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function toM3U(channels: Channel[]): string {
  const lines = ['#EXTM3U'];
  for (const c of channels) {
    const web = c.web ? ' web="1"' : '';
    const logo = c.logo ? ` tvg-logo="${c.logo}"` : '';
    lines.push(`#EXTINF:-1 tvg-id="${c.id}"${logo}${web} group-title="${c.categories.join(';') || 'uncategorized'}",${c.name}`);
    if (c.referrer) lines.push(`#EXTVLCOPT:http-referrer=${c.referrer}`);
    if (c.userAgent) lines.push(`#EXTVLCOPT:http-user-agent=${c.userAgent}`);
    lines.push(c.url);
  }
  return lines.join('\n') + '\n';
}

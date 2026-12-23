import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { Channel, loadChannels, readJson, Status, toM3U } from './lib.js';

const status = await readJson<Status>('data/status.json', {});
const checked = Object.keys(status).length > 0;
const channels = (await loadChannels())
  .filter((c) => !checked || status[c.url]?.result === 'online')
  .map((c) => ({ ...c, web: status[c.url]?.web }));
if (checked && !channels.length) throw new Error('No stream passed the check');

await rm('public', { recursive: true, force: true });
await mkdir('public/countries', { recursive: true });
await mkdir('public/categories', { recursive: true });

const links: string[] = [];
async function emit(path: string, list: Channel[]) {
  await writeFile(`public/${path}`, toM3U(list));
  links.push(`<li><a href="${path}">${path}</a> (${list.length})</li>`);
}

await emit('index.m3u', channels);
const menu: object[] = [{ name: 'All channels', path: 'index.m3u' }];
for (const [dir, keys] of [
  ['countries', (c: Channel) => [c.country]],
  ['categories', (c: Channel) => (c.categories.length ? c.categories : ['uncategorized'])],
] as const) {
  const groups = new Map<string, Channel[]>();
  for (const c of channels)
    for (const k of new Set(keys(c))) groups.set(k, [...(groups.get(k) ?? []), c]);
  const items: object[] = [];
  for (const k of [...groups.keys()].sort()) {
    await emit(`${dir}/${k}.m3u`, groups.get(k)!);
    const name = dir === 'countries' ? (k === 'xx' ? 'Unknown' : new Intl.DisplayNames(['en'], { type: 'region' }).of(k.toUpperCase())) : k;
    items.push({ name, path: `${dir}/${k}.m3u` });
  }
  menu.push({ name: dir === 'countries' ? 'Countries' : 'Categories', items });
}

const tamil = channels.filter((c) => c.categories.includes('tamil'));
const tamilItems = [{ name: 'All Tamil', path: 'categories/tamil.m3u' }];
await mkdir('public/tamil');
if (!tamil.length) await emit('categories/tamil.m3u', []);
for (const k of [...new Set(tamil.flatMap((c) => c.categories))].filter((k) => k !== 'tamil').sort()) {
  await emit(`tamil/${k}.m3u`, tamil.filter((c) => c.categories.includes(k)));
  tamilItems.push({ name: k, path: `tamil/${k}.m3u` });
}
await mkdir('public/mag');
await copyFile('web/app.html', 'public/index.html');
await copyFile('web/app.html', 'public/mag/index.html');
await writeFile('public/menu.json', JSON.stringify({ all: menu[0], countries: (menu[1] as any).items, categories: (menu[2] as any).items, tamil: tamilItems }));
await writeFile('public/playlists.html', `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>SNWD IPTV playlists</title><style>:root{color-scheme:light dark}body{font-family:sans-serif;margin:2rem}</style><h1>SNWD IPTV playlists</h1><p>In VLC, choose Media, then Open Network Stream, and paste a link.</p><ul>${links.join('')}</ul>`);
console.log(`Built ${links.length} playlists from ${channels.length} streams, ${tamil.length} Tamil, ${channels.filter((c) => c.web).length} browser-playable`);

// All channels and URLs here are synthetic test fixtures
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { normalize, toM3U } from '../src/lib.js';
import { probe } from '../src/check.js';

test('rejects bad URLs and unsafe country codes', () => {
  assert.equal(normalize({ name: 'Fixture', url: 'file:///etc/passwd' }), null);
  assert.equal(normalize({ name: 'Fixture', url: 'http://example.com/a', country: '../..' })!.country, 'xx');
});

test('writes M3U without line injection', () => {
  const out = toM3U([normalize({ name: 'Fix\nture', url: 'http://example.com/a.m3u8', categories: ['News'] })!]);
  assert.equal(out.split('\n').length, 4);
  assert.match(out, /group-title="news",Fix ture/);
});

test('probe classifies online, restricted and offline', async () => {
  const server = createServer((req, res) => {
    res.statusCode = req.url === '/geo.m3u8' ? 403 : req.url === '/live.m3u8' || req.url === '/seg.ts' ? 200 : 404;
    res.end(req.url === '/live.m3u8' ? '#EXTM3U\nseg.ts\n' : 'x');
  });
  await new Promise<void>((r) => server.listen(0, r));
  const base = `http://localhost:${(server.address() as { port: number }).port}`;
  const run = async (p: string) => (await probe(normalize({ name: 'Fixture', url: base + p })!)).result;
  assert.deepEqual([await run('/live.m3u8'), await run('/geo.m3u8'), await run('/gone.m3u8')], ['online', 'restricted', 'offline']);
  server.close();
});

test('player page closes its script, because home.sh appends another one', async () => {
  const { readFile } = await import('node:fs/promises');
  assert.match(await readFile('web/app.html', 'utf8'), /<\/script>\s*$/);
});

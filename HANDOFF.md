# Brief for ChatGPT

Help me publish this project, "SNWD IPTV" by Santhos.N, on GitHub Pages. My GitHub username is snwebdev211-jpg
and the repo should be `iptv-collection`. The code is in the attached zip. Do not rewrite it; guide me step by step
(I may be on a phone, so GitHub Codespaces is useful).

## Publish
1. Create a public repo `iptv-collection` with a README.
2. Upload the zip with Add file > Upload files, then open a Codespace and run:
   `unzip -o iptv-collection.zip && rm iptv-collection.zip && git add -A && git commit -m "SNWD IPTV" && git push`
3. Settings > Pages > Source: GitHub Actions.
4. Actions > Build and publish > Run workflow. It takes several minutes because it checks every stream.
5. Site: https://snwebdev211-jpg.github.io/iptv-collection/ (MAG portal: add `mag/`, VLC: add `index.m3u`,
   Tamil: add `categories/tamil.m3u`).

## How it works
- TypeScript on Node 22. `src/import.ts` pulls iptv-org data, `src/check.ts` tests streams,
  `src/build.ts` writes M3U files and the menu into `public/`.
- `web/app.html` is the player and MAG menu; `web/skin.*` and `web/keys.js` add the design, logo and laptop keys.
- Extra channels go in `sources/manual.json`; removals go in `blocklist.json`.
- Live Vercel copy: https://iptv-collection.vercel.app

## Known limits
- Streams can die at any time, and some are geo-blocked. Browsers play fewer streams than VLC.
- Not tested on a real MAG box.
- The imported list includes pay channels (for example Star Vijay and Colors Tamil) whose streams are likely
  unauthorised. Remove them before publishing to avoid takedowns or account suspension.

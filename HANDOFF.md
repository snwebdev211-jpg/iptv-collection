# Brief for ChatGPT

Help maintain and publish **SNWD IPTV** by Santhos.N in the GitHub repository
[snwebdev211-jpg/iptv-collection](https://github.com/snwebdev211-jpg/iptv-collection).
The latest project source is the uploaded `iptv-collection.zip`. Preserve its implementation unless asked to change it.

## Publish

1. Use Node.js 22.
2. Install dependencies with `npm ci`.
3. Run `npm test`, `npm run import`, `npm run check`, and `npm run build`.
4. Run `sh web/home.sh` to copy the logo and home-screen script into the generated `public/` directory.
5. Publish `public/` using GitHub Pages with the **GitHub Actions** source.
6. The workflow is `.github/workflows/update.yml`; it runs on pushes to `main`, daily, or manually.

## Published links

- Main site: https://snwebdev211-jpg.github.io/iptv-collection/
- MAG-style portal: https://snwebdev211-jpg.github.io/iptv-collection/mag/
- Playlists page: https://snwebdev211-jpg.github.io/iptv-collection/playlists.html
- All channels: https://snwebdev211-jpg.github.io/iptv-collection/index.m3u
- Tamil channels: https://snwebdev211-jpg.github.io/iptv-collection/categories/tamil.m3u
- Repository: https://github.com/snwebdev211-jpg/iptv-collection
- Actions: https://github.com/snwebdev211-jpg/iptv-collection/actions

## How it works

- `src/import.ts` imports stream and channel metadata from the public iptv-org API.
- `src/check.ts` probes stream URLs and identifies online, restricted, and offline streams.
- `src/build.ts` generates M3U playlists, country/category lists, Tamil lists, and menu data in `public/`.
- `web/app.html` contains the player and main TV interface.
- `web/home.js` adds the home-screen layout and weather panel; `web/home.sh` installs it and the logo in the generated site.
- Extra entries go in `sources/manual.json`; excluded channel IDs and stream URLs go in `blocklist.json`.

## Limitations and content policy

Streams may stop working, be geo-restricted, or fail in particular players. Browser playback supports fewer streams than dedicated IPTV apps. The interface has MAG/STB integration, but it has not been verified on a physical MAG device. Only use streams that you are authorized to access and redistribute. Public reachability does not itself grant redistribution rights. Do not add paid-service restreams, leaked credentials, or private subscription links.

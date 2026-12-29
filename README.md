# SNWD IPTV

**SNWD IPTV** is a live-TV playlist and player project by **Santhos.N**. It imports publicly listed IPTV metadata, checks stream availability, and builds M3U playlists together with a browser-based TV interface and a MAG-style portal.

## Live links

| Resource | Link |
|---|---|
| Main website | [Open SNWD IPTV](https://iptv-collection.vercel.app/) |
| MAG-style portal | [Open the MAG portal](https://iptv-collection.vercel.app/mag/) |
| Generated playlist directory | [Browse playlists](https://iptv-collection.vercel.app/playlists.html) |
| All channels (M3U) | [Open index.m3u](https://iptv-collection.vercel.app/index.m3u) |
| Tamil channels (M3U) | [Open tamil.m3u](https://iptv-collection.vercel.app/categories/tamil.m3u) |
| Generated menu data | [Open menu.json](https://iptv-collection.vercel.app/menu.json) |
| GitHub repository | [View source code](https://github.com/snwebdev211-jpg/iptv-collection) |
| Build and deployment history | [GitHub Actions](https://github.com/snwebdev211-jpg/iptv-collection/actions) |

The primary live deployment is hosted on Vercel. GitHub hosts the source repository and automation; GitHub Pages is a separate deployment and may not be the active public URL.

> Playlist contents and stream availability can change during refreshes. A successful build does not guarantee that every stream will play on every device, network, or region.

## What is included

- A web-based TV interface with Tamil, Live TV, Countries, and Favorites sections.
- M3U playlists for all generated channels, countries, and categories.
- A separate Tamil playlist and Tamil category playlists.
- A MAG-style portal route at `/mag/` with STB integration hooks.
- A stream checker that records online, restricted, and offline results.
- Automated builds with Vercel hosting and GitHub Actions refresh/deployment workflows.

The home screen includes a date/time display and a weather panel powered by [Open-Meteo](https://open-meteo.com/). The interface supports favourites and last-watched channels using browser/device local storage, and provides keyboard/remote navigation. The player uses [hls.js](https://github.com/video-dev/hls.js) for supported browser HLS playback.

## Use the playlists

### VLC Media Player

1. Copy one of the M3U links from the table above.
2. Open VLC.
3. Select **Media → Open Network Stream**.
4. Paste the URL and choose **Play**.

You can also download an M3U file and open it directly in a compatible player.

### Other IPTV applications

In an IPTV app that supports remote M3U playlists, add the desired URL as an **M3U playlist** or **playlist URL**. Menu wording varies by app.

- Use the all-channels playlist for the complete generated list.
- Use the Tamil playlist for channels classified under the Tamil category.
- Country and category playlists are generated dynamically from the imported channel metadata.

Some applications may not support every stream format, codec, HTTP header, or provider restriction.

### MAG-style portal

Use this portal address in a compatible device or portal field:

```
https://iptv-collection.vercel.app/mag/
```

The project includes MAG/STB integration hooks, but it has **not been confirmed on a physical MAG box**. Compatibility depends on the device, firmware, and middleware.

## How it works

The automated build follows this sequence:

1. **Import:** downloads stream, channel, logo, blocklist, and feed metadata from the public [iptv-org API](https://iptv-org.github.io/).
2. **Filter and normalize:** retains streams associated with known channel metadata, excludes source entries marked adult or closed, applies the source blocklist, and validates stream URLs.
3. **Check:** probes each stream and records whether it is online, restricted, or offline.
4. **Build:** generates M3U playlists, country/category files, Tamil playlists, menu data, and the player pages in `public/`.
5. **Home-screen assets:** `web/home.sh` copies the logo, fonts and `web/home.js` into the generated output.
6. **Publish:** GitHub Actions deploys the generated `public/` directory to GitHub Pages, while the connected Vercel project can build and serve the same output.

The web interface filters the channel list to streams marked as browser-playable by the checker. A MAG/STB environment uses the device playback integration instead. Therefore, a dedicated IPTV player such as VLC may show more playable channels than a normal browser.

## Playlist paths

The following files are generated during a successful build:

| Playlist type | Path |
|---|---|
| All channels | `index.m3u` |
| Country playlist | `countries/{country-code}.m3u` |
| Category playlist | `categories/{category}.m3u` |
| All Tamil channels | `categories/tamil.m3u` |
| Tamil category playlist | `tamil/{category}.m3u` |
| Player menu data | `menu.json` |
| Playlist directory page | `playlists.html` |

Country and category playlist names depend on the metadata returned by the import. Not every possible country or category is guaranteed to have a file. See the [generated playlists page](https://iptv-collection.vercel.app/playlists.html) for the current list.

## Automatic updates

The GitHub Actions workflow is named **Build and publish**.

It runs:
- On every push to the `main` branch.
- Daily at **07:17 UTC**.
- Manually when **Run workflow** is selected in GitHub Actions.

The workflow installs dependencies, runs tests, imports source data, checks streams, builds the site, runs `web/home.sh`, and deploys the generated `public/` directory to GitHub Pages. Vercel builds use the same current `web/home.sh` asset step.

Check [GitHub Actions](https://github.com/snwebdev211-jpg/iptv-collection/actions) for the latest build status and logs. The stream-checking step takes about 25 minutes on GitHub, because it checks 30 streams at a time there (`CONCURRENCY`). Checking more at once makes working streams time out. If under 40% of streams pass, the build stops and the site keeps its previous version.

## Run locally

### Requirements

- Node.js **22**
- npm
- Git

### Install

```bash
git clone https://github.com/snwebdev211-jpg/iptv-collection.git
cd iptv-collection
npm ci
```

### Available commands

```bash
npm test          # run automated tests
npm run typecheck # run the TypeScript type check
npm run import    # import current iptv-org data
npm run check     # check stream availability
npm run build     # generate playlists and website files in public/
sh web/home.sh    # copy the logo and home-screen script into public/
```

To run the complete build locally:

```bash
npm ci
npm test
npm run import
npm run check
npm run build
sh web/home.sh
```

After building, serve the generated `public/` directory using a local static web server. The repository does not define a dedicated preview command.

## Add a channel

Add manually maintained channel entries to `sources/manual.json`. It must be a JSON array. Supported fields include:

| Field | Purpose |
|---|---|
| `name` | Channel display name |
| `url` | HTTP or HTTPS stream URL |
| `country` | Two-letter country code, such as `ca` |
| `categories` | Array of category names |
| `id` | Optional channel identifier |
| `logo` | Optional logo URL |
| `referrer` | Optional HTTP referrer required by a stream |
| `userAgent` | Optional user-agent value required by a stream |

Example:

```json
[
  {
    "id": "ExampleChannel.ca",
    "name": "Example Channel",
    "url": "https://example.com/live/stream.m3u8",
    "country": "ca",
    "categories": ["news"]
  }
]
```

Only add streams that you are authorized to use and redistribute. Do not add private credentials, paid subscription URLs, or streams that bypass access controls.

## Block a channel or stream

Edit the root-level `blocklist.json` file. Add the exact channel ID to `channels`, or the exact stream URL to `urls`.

```json
{
  "channels": ["ExampleChannel.ca"],
  "urls": ["https://example.com/stream.m3u8"]
}
```

The blocklist is applied when channels are loaded for the build. Commit the change to `main` to trigger a new build and deployment.

## Project structure

```
.
├── .github/
│   └── workflows/
│       └── update.yml       # automated build and GitHub Pages deployment
├── sources/
│   └── manual.json          # manually maintained channel entries
├── src/
│   ├── import.ts            # import channel and stream metadata
│   ├── check.ts             # probe stream availability
│   ├── build.ts             # generate playlists and public site
│   └── lib.ts               # channel loading, normalization, M3U helpers
├── web/
│   ├── app.html             # player and main TV interface
│   ├── home.js              # MAG-style look: home screen, lists, weather, channel banner
│   ├── font-*.woff2         # PT Sans fonts (licence in font-license.txt)
│   ├── home.sh              # copy home-screen assets into public/
│   ├── logo.png             # project logo
│   └── logo.svg             # fallback logo
├── test/                    # automated tests
├── blocklist.json           # excluded channel IDs and stream URLs
├── package.json             # npm scripts and dependencies
├── package-lock.json
├── tsconfig.json
└── vercel.json              # Vercel build configuration
```

The `public/` directory is generated during the build and is not maintained as source. GitHub Actions publishes it to GitHub Pages; Vercel serves its own build of the same generated output.

## Troubleshooting

- **A channel will not play:** it may be offline, geo-restricted, blocked by the provider, or unsupported by the player.
- **A channel works in VLC but not in a browser:** browser playback has additional codec, cross-origin, and format requirements. The web interface only lists streams identified as browser-playable.
- **A channel is missing:** check the latest import metadata, the stream-check result, and whether the channel ID or URL appears in `blocklist.json`.
- **The site did not update:** inspect the latest [GitHub Actions run](https://github.com/snwebdev211-jpg/iptv-collection/actions). A failed run does not publish a new successful build.
- **A playlist URL is unavailable:** confirm that the latest workflow completed and that the requested category or country playlist was generated.

## Copyright, content, and takedowns

SNWD IPTV is a playlist-generation and playback-interface project. It does not grant rights to any channel, programme, logo, or stream.

- Only use streams that the broadcaster or rights holder makes publicly available **and that you are authorized to use and redistribute**.
- Do not include paid-service restreams, leaked logins, private subscription links, or streams that bypass access controls.
- Imported third-party links are not individually verified for copyright ownership or redistribution permission.
- A stream being publicly reachable does not automatically mean it is licensed for redistribution.
- Remove content promptly when a rights holder or authorized representative makes a valid removal request. Add the channel ID or URL to `blocklist.json` and rebuild the site.
- Channel names, trademarks, and logos belong to their respective owners.

Users are responsible for ensuring that their use and distribution of playlists complies with applicable laws and content owners' rights.

## Credits

- **Project:** SNWD IPTV
- **Creator:** Santhos.N
- **Channel and stream metadata:** [iptv-org](https://github.com/iptv-org)
- **Browser HLS playback:** [hls.js](https://github.com/video-dev/hls.js)
- **Weather data:** [Open-Meteo](https://open-meteo.com/)

## More project links

- [Live website](https://iptv-collection.vercel.app/)
- [MAG-style portal](https://iptv-collection.vercel.app/mag/)
- [Playlist directory](https://iptv-collection.vercel.app/playlists.html)
- [GitHub source repository](https://github.com/snwebdev211-jpg/iptv-collection)
- [Build history and logs](https://github.com/snwebdev211-jpg/iptv-collection/actions)

---

**SNWD IPTV — By Santhos.N**

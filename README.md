# SNWD IPTV

**SNWD IPTV** is a community-oriented live-TV playlist and player project by **Santhos.N**. It collects publicly listed IPTV stream information, checks stream availability, and builds downloadable M3U playlists plus a web/MAG-style TV interface.

- **Website:** https://snwebdev211-jpg.github.io/iptv-collection/
- **Playlists index:** https://snwebdev211-jpg.github.io/iptv-collection/playlists.html
- **MAG-style portal:** https://snwebdev211-jpg.github.io/iptv-collection/mag/
- **All channels (M3U):** https://snwebdev211-jpg.github.io/iptv-collection/index.m3u
- **Tamil channels (M3U):** https://snwebdev211-jpg.github.io/iptv-collection/categories/tamil.m3u
- **Generated menu data:** https://snwebdev211-jpg.github.io/iptv-collection/menu.json
- **GitHub repository:** https://github.com/snwebdev211-jpg/iptv-collection
- **GitHub Actions builds:** https://github.com/snwebdev211-jpg/iptv-collection/actions

> Stream availability and playlist contents can change whenever the source data is refreshed. A successful build does not guarantee that every channel will play on every device or in every country.

## Quick links

| Resource | Link |
|---|---|
| Main player website | [Open SNWD IPTV](https://snwebdev211-jpg.github.io/iptv-collection/) |
| MAG portal | [Open MAG portal](https://snwebdev211-jpg.github.io/iptv-collection/mag/) |
| Playlist directory | [Browse all playlists](https://snwebdev211-jpg.github.io/iptv-collection/playlists.html) |
| Complete M3U playlist | [index.m3u](https://snwebdev211-jpg.github.io/iptv-collection/index.m3u) |
| Tamil M3U playlist | [tamil.m3u](https://snwebdev211-jpg.github.io/iptv-collection/categories/tamil.m3u) |
| Repository source code | [GitHub](https://github.com/snwebdev211-jpg/iptv-collection) |
| Build and deployment status | [GitHub Actions](https://github.com/snwebdev211-jpg/iptv-collection/actions) |

## Using the playlists

### VLC Media Player

1. Copy the M3U playlist link you want from the links above.
2. Open VLC.
3. Select **Media → Open Network Stream**.
4. Paste the playlist URL and select **Play**.

You can also download an M3U file and open it directly in a compatible player.

### Other IPTV players

In an IPTV application that supports remote M3U playlists, add the playlist URL as an **M3U playlist / playlist URL**. The exact menu names depend on the application.

- Use the complete M3U URL for the full generated channel list.
- Use the Tamil M3U URL for the Tamil-category list.
- Some players may not support every stream format, request header, codec, or broadcaster restriction.

### MAG-compatible devices

The portal URL to try in a MAG device's portal settings is:

```
https://snwebdev211-jpg.github.io/iptv-collection/mag/
```

The interface includes channel categories, a Tamil section, live-TV listings, favourites, last-watched channels, and remote-control keyboard navigation. The app contains MAG/STB integration hooks, but it has **not been confirmed on a physical MAG box**. Compatibility can vary by device firmware and middleware.

## What the project does

The automated pipeline is:

1. **Import:** downloads public channel, stream, logo, blocklist, and feed metadata from the iptv-org public API.
2. **Filter and normalize:** keeps streams associated with known channels, excludes entries marked adult or closed by the source metadata, applies the imported channel blocklist, validates URLs, and normalizes channel metadata.
3. **Check:** probes streams and records whether they are online, restricted, or offline.
4. **Build:** generates M3U playlists, country/category playlists, Tamil playlists, and menu data.
5. **Publish:** deploys the generated website to GitHub Pages.

The web player uses the generated menu and playlists. In an ordinary web browser it filters the channel list to streams marked as browser-playable by the checker; a MAG/STB environment uses the device playback integration instead. Browser playback is therefore expected to show fewer channels than a dedicated IPTV application such as VLC.

## Playlist links and URL patterns

The following paths are generated during each successful build:

| Playlist | Published path |
|---|---|
| All channels | `index.m3u` |
| Country playlists | `countries/{country-code}.m3u` |
| Category playlists | `categories/{category}.m3u` |
| All Tamil channels | `categories/tamil.m3u` |
| Tamil category playlists | `tamil/{category}.m3u` |

Country and category files are generated from the channel metadata available at build time. Not every possible country or category has a playlist. The [playlists index](https://snwebdev211-jpg.github.io/iptv-collection/playlists.html) lists the files produced by the latest build.

## Automatic updates

GitHub Actions builds and deploys the project:

- **On every push** to the `main` branch.
- **Daily** at 07:17 UTC.
- **Manually** through the GitHub Actions workflow-dispatch control.

The workflow runs the tests, imports current source data, checks streams, generates the site, and deploys the `public/` output to GitHub Pages.

Check the [Actions page](https://github.com/snwebdev211-jpg/iptv-collection/actions) for the latest run and its logs. A scheduled run can take several minutes because it checks many streams.

## Run it locally

### Requirements

- Node.js **22**
- npm
- Git (to clone the repository)

### Setup

```bash
git clone https://github.com/snwebdev211-jpg/iptv-collection.git
cd iptv-collection
npm ci
```

### Commands

```bash
npm test          # run the automated tests
npm run typecheck # run the TypeScript type check
npm run import    # import current iptv-org source data
npm run check     # check stream availability
npm run build     # generate playlists and website files in public/
sh web/skin.sh    # add the web skin, scripts, and logo to public/
```

To reproduce the main build sequence locally:

```bash
npm ci
npm test
npm run import
npm run check
npm run build
sh web/skin.sh
```

Then serve the generated `public/` directory with a local static web server. The project does not define a dedicated local preview command.

## Adding a channel

Additional entries can be maintained in `sources/manual.json`. It is a JSON array. Each channel entry can contain:

- `name`: channel display name
- `url`: stream URL (HTTP or HTTPS)
- `country`: two-letter country code, such as `ca`
- `categories`: array of category names
- `id`: optional channel identifier
- `logo`: optional logo URL
- `referrer`: optional HTTP referrer required by the stream
- `userAgent`: optional user-agent value required by the stream

Example format:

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

Use real stream URLs only when you have permission to use and redistribute them. Do not add credentials, private playlist links, or streams obtained by bypassing a subscription.

## Blocking a channel or stream

To exclude a channel, edit the root-level `blocklist.json` file. Add its exact channel ID to the `channels` array, or its exact stream URL to the `urls` array.

```json
{
  "channels": [
    "ExampleChannel.ca"
  ],
  "urls": [
    "https://example.com/stream.m3u8"
  ]
}
```

The blocklist is applied when channels are loaded for the build. Commit the change to `main` to trigger a new deployment.

## Project structure

```
.
├── .github/
│   └── workflows/
│       └── update.yml       # automated build and GitHub Pages deployment
├── sources/
│   ├── manual.json          # manually maintained channel entries
│   └── iptv-org.json        # imported source data (generated)
├── src/
│   ├── import.ts             # imports source metadata and streams
│   ├── check.ts              # checks stream availability
│   ├── build.ts              # creates playlists and site output
│   └── lib.ts                # channel loading, normalization, M3U helpers
├── web/
│   ├── app.html              # web player and MAG-style interface
│   ├── skin.css              # visual styling
│   ├── skin.js               # interface scripts
│   ├── keys.js               # keyboard / remote key handling
│   ├── skin.sh               # copies web assets into public/
│   └── logo.*                # project logo assets
├── test/                     # automated tests
├── blocklist.json            # excluded channel IDs and stream URLs
├── package.json              # scripts and dependencies
├── package-lock.json
└── tsconfig.json
```

The `public/` directory is generated by the build and is not committed as source. The workflow publishes that generated directory as the GitHub Pages artifact.

## Troubleshooting

- **A channel does not play:** the stream may be offline, geo-restricted, removed by its provider, or incompatible with the player.
- **A playlist works in VLC but not in a browser:** browsers have stricter cross-origin, codec, and streaming-format requirements. The web interface intentionally lists streams that the checker identifies as browser-playable.
- **A channel is missing:** check whether its source metadata is available, whether it passed the stream check, and whether its ID or URL is in `blocklist.json`.
- **The website has not updated:** open the [Actions page](https://github.com/snwebdev211-jpg/iptv-collection/actions) and inspect the latest workflow run. A failed workflow does not publish a new successful build.
- **A playlist URL returns an error:** check the latest deployment and confirm the requested country/category playlist exists in the generated [playlist index](https://snwebdev211-jpg.github.io/iptv-collection/playlists.html).

## Content, copyright, and takedowns

SNWD IPTV is a playlist-generation and playback-interface project. It does not grant rights to any television channel, programme, logo, or stream.

- Only add or redistribute streams that the broadcaster or rights holder makes publicly available **and that you are authorized to use**.
- Do not include paid-service restreams, leaked logins, private subscription links, or streams that bypass access controls.
- Imported third-party stream URLs are not individually verified for copyright ownership or redistribution permission.
- A stream being publicly reachable does not automatically mean it is licensed for redistribution.
- Remove content promptly when a rights holder or authorized representative makes a valid removal request. Use the blocklist instructions above and rebuild the site.
- Channel names, trademarks, and logos belong to their respective owners.

Users are responsible for ensuring that their use and distribution of any playlist complies with applicable laws and the rights of content owners.

## Credits

- **Project:** SNWD IPTV
- **Creator:** Santhos.N
- **Stream and channel metadata source:** [iptv-org](https://github.com/iptv-org)
- **Stream player support:** [hls.js](https://github.com/video-dev/hls.js)
- **Weather data in the interface:** [Open-Meteo](https://open-meteo.com/)

## Project links

- [SNWD IPTV — Live website](https://snwebdev211-jpg.github.io/iptv-collection/)
- [SNWD IPTV — MAG portal](https://snwebdev211-jpg.github.io/iptv-collection/mag/)
- [SNWD IPTV — Playlists](https://snwebdev211-jpg.github.io/iptv-collection/playlists.html)
- [SNWD IPTV — GitHub repository](https://github.com/snwebdev211-jpg/iptv-collection)
- [SNWD IPTV — Actions / build history](https://github.com/snwebdev211-jpg/iptv-collection/actions)

---

**SNWD IPTV — By Santhos.N**

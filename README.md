# IPTV collection

Needs Node 22.

    npm install
    npm run import   # fetch public streams from iptv-org
    npm run check    # test every stream
    npm run build    # write playlists to public/

- Add your own channels to `sources/manual.json`:
  `[{ "name": "...", "url": "https://...", "country": "ca", "categories": ["news"] }]`
- A stream is dropped from playlists after 3 failed checks in a row, and returns when it works again.
- Hosting: import the repo in Vercel. The Daily refresh workflow rebuilds it every day.

## Content and takedowns
Only add streams that the broadcaster makes publicly available. No paid-service restreams or leaked logins.
Imported links are third-party data and are not individually verified for rights.
To honour a removal request, add the channel id or URL to `blocklist.json`.

## MAG menu
Set the portal URL to https://iptv-collection.vercel.app/mag/

# DROP ZONE — Fortnite Intel

A mobile-first Fortnite companion app with live item-shop, leak, news, new-cosmetic, weapon, discovery-radar, treasure and cosmetics feeds.

## Local preview

```sh
npm install
npm test
npm run build
npm run start
```

## Android APK

Open the repository's Actions tab and run **Build Drop Zone APK**. Download the `drop-zone-debug-apk` artifact from the completed run, extract it, then install `app-debug.apk` on Android. This is a debug build for testing, not a Play Store release.

## Data sources

- 9NTY API: shop, leaks, news, new cosmetics, weapons, radar and treasure.
- Fortnite-API: cosmetics and map data. Player stats require a server-side key.
- Fortnite.gg: no documented public developer API was verified, so this app does not claim an integration or scrape private endpoints.

Leaks are discoveries, not confirmed release dates. Unofficial fan project; not affiliated with Epic Games.

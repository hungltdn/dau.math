# Đậu Đen on Android TV: the shell

A small Android app (Java, no libraries) that opens the TV version of Đậu Đen full screen from the TV's home screen.
It holds no game content. Nothing here is served by Cloudflare, which ships `public/` only.

**Status, 23 Dec 2026: builds on GitHub, 18 unit tests pass, and `may-ao.sh` passes on a Android TV emulator (Android 14, web engine 113)
with a test page. Not yet run on a real TV, on an older Android, with the real `/tv/` page, or through a real loss of network.
No release key exists, so there is no file to hand out.**

## Loaded from the site, not bundled

- The page comes from `https://dau.bunchuyenthanhly.com/tv/` (`start_url` in `app/build.gradle`).
- A merge to `main` updates the TV as well; the APK is installed once.
- Same address as the app, so `/api/family` accepts the TV without changes (it refuses writes from other origins).
- After the first launch with a network, the service worker opens it with none. The very first launch needs a network.
- Progress is the page's own localStorage. Clearing the app's data or uninstalling it deletes it, unless it is synced.

## What the page must do

| Topic | Rule |
|---|---|
| Address | Live at `/tv/`. Until then the shell shows its "try again" panel |
| Offline | Every file the TV page needs is in `CORE` of `public/sw.js`, `tv/` included |
| Size | A 1080p TV gives 960×540 CSS pixels at 2x, some boxes 1280×720 or 1920×1080. Scale to the window |
| Keys | Use `event.key` (`event.code` may be empty): `ArrowUp/Down/Left/Right`, `Enter` for OK with repeats while held, `Escape` for Back |
| Back at the first screen | `location.href = 'dautv://thoat'` opens the shell's "Con muốn nghỉ chơi à?" panel. Only do it inside the shell |
| Inside the shell? | `navigator.userAgent.includes('DauDenTV/')` |
| Voice | Recordings only. Android's web engine has no `speechSynthesis` |
| Hidden | Stop voice and music on `visibilitychange` |
| Links | Only the app's own site opens; everything else is blocked |

## The shell's own behaviour

- Back never closes the app. Short press: `Escape` to the page. Held 1.2 s: the leave panel, whatever the page is doing. OK on that panel means "Chơi tiếp".
- No network, a site error, or 30 s with nothing on screen: a panel for the parents with "Thử lại". It also reopens by itself when the network returns.
- If the TV runs out of memory and drops the page, the shell opens it again; twice in a minute and it asks first.
- Web engine older than Chrome 111 (the app uses `color-mix()` and `:has()`): asks the parents to update "Android System WebView".
- Permissions: internet and network state only. No Google backup of the child's data.

## Assumed

Android 7 or later on Android TV or Google TV. The TV's exact model is not known. Xiaomi's PatchWall sets without Google Play (China models) are not covered: their web engine cannot be updated.

## Build and test

Needs JDK 17 and Google's Android SDK (platform 35, build tools 35), whose licence the owner accepts.

```sh
./gradlew testDebugUnitTest   # keys, back, links, no network, recovery
./gradlew assembleDebug       # test app, its own name and data (…dautv.thu)
```

`kiem-tra/may-ao.sh` drives the test app on an Android TV emulator with key presses. Every push to the
`tv-shell` branch builds and does both on GitHub (`.github/workflows/tv-shell.yml`). The repo is public, so its test builds are too.

## The signing key

Android only updates an app signed with the same key. Lose the key and the app must be uninstalled first, which erases the TV's progress.
The key and its passwords never go in this repo, a message or a shared folder. `app/build.gradle` reads them from
`DAUTV_KEYSTORE`, `DAUTV_STORE_PASS`, `DAUTV_KEY_ALIAS` and `DAUTV_KEY_PASS`.
Keep `applicationId` as it is for the same reason, and raise `versionCode` for every new APK.

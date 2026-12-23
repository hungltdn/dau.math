# Đậu Đen on Android TV: the shell

A small Android app (Java, no libraries) that opens the TV version of Đậu Đen full screen from the TV's home screen.
Nothing here is served by Cloudflare, which ships `public/` only.

**Status, 23 Dec 2026: see the last run of the "Vỏ tivi" workflow. Not yet run on a real TV or on an older Android.**

## Where the game comes from

1. The live site, `https://dau.bunchuyenthanhly.com/tv/`. A merge to `main` updates the TV too; the APK is installed once.
2. After the first launch from the site, the page's own offline worker opens it with no network.
3. A spare copy of `public/` packed in the APK, for when the site can't give the game: no network on the very first launch,
   no TV version on the site, a game not ready after 20 s, or a page that arrives half. The next launch asks the site again.

All three answer under the site's address, so progress (localStorage) is one and the same and `/api/family` works.
Clearing the app's data or uninstalling it deletes the progress, unless a family code is on.

## What the page may rely on

| Topic | Rule |
|---|---|
| Size | A 1080p TV gives 960×540 CSS pixels at 2x; the page's own viewport line (width=1280) is followed |
| Keys | `event.key` (`event.code` may be empty): the four arrows, `Enter` for OK with repeats while held, `Escape` for Back |
| Leaving | `dautv://thoat` opens the shell's "Con muốn nghỉ chơi à?" panel; `dautv://nghi` leaves after the page's own question |
| Inside the shell? | `navigator.userAgent.includes('DauDenTV/')` |
| Voice | Recordings only: Android's web engine has no `speechSynthesis`. Sound may start by itself |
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
./gradlew testDebugUnitTest                         # keys, back, links, no network, recovery
./gradlew assembleThu -PwebDir=$PWD/../public       # the file for the TV, with the spare copy, signed with a throwaway key
```

Every push to the `tv-shell` branch builds it on GitHub (`.github/workflows/tv-shell.yml`), plays it on an Android TV emulator with
arrows, OK and Back (`kiem-tra/`), and then puts the file on the branch `tv-file`. The repo is public, so that file is too.

## The signing key

Android only updates an app signed with the same key. Lose the key and the app must be uninstalled first, which erases the TV's progress.
The key and its passwords never go in this repo, a message or a shared folder. `app/build.gradle` reads them from
`DAUTV_KEYSTORE`, `DAUTV_STORE_PASS`, `DAUTV_KEY_ALIAS` and `DAUTV_KEY_PASS`.
Keep `applicationId` as it is for the same reason, and raise `versionCode` for every new APK.

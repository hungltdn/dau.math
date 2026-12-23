# What a travel shell must provide to run inside the app

The shell is everything the student sees in `public/du-lich/` (home, map, passport, activities). It can be replaced whole.
Opening, saving, family sync, exit, offline use, loading by city and the television notice live outside it and stay as they are.

## Files in public/du-lich/
| File | Whose | Note |
|---|---|---|
| `index.html` | shell | loads, in this order: `cities.js`, `journey.js`, `app.js`, then the shell's own scripts. Plain names; `?v=` is added by the tool |
| `core.js`, `style.css`, more `.js`/`.css` | shell | any names, beside `index.html` |
| `a/` | shell | its own pictures, sounds, models, workers. Ask for them with `HOST.asset('globe.webp')` |
| `c/<id>/` | cities | `city.js` and its files. API unchanged: `TRAVEL.city({...})` |
| `journey.js` | shell | `window.JOURNEY[grade]`, second column = city id |
| `cities.js` | tool | `CITIES`, `CITY_FILES`, `SHELL_FILES`. Never by hand |
| `app.js`, `app.css` | app | sets `window.TRAVEL_HOST` and shows the first questions (name, grade) |

After any change: `node tools/du-lich/dong-goi.mjs [folder of a city ...]`, then a new `V` in `public/sw.js` and `__ver` in `public/index.html`.

## What the app gives: window.TRAVEL_HOST
| Hook | Use |
|---|---|
| `load()` | `{city, done, grade, bag, best}` or `null`. Synchronous |
| `save(data)` | same fields; call after everything worth keeping. It only ever adds: nothing saved is lost by leaving a field out |
| `src(city, file)` | address of a city's file. Use it for every one, or updates and offline use break |
| `asset(file)` | address of a file in `a/` |
| `start()` | call once when the first screen can be drawn. It takes the loading cover away, may show the first questions, and returns `'home'` or `'trip'` |
| `none()` | call instead when no city could be loaded (no network) |
| `menu()` | `[[label, run], ...]`: change player, change age, save to another device. Show them somewhere within two taps |
| `who()` | the student's name, or `''`. Text, never HTML |

What is saved, per child, on every device of the family:
- `done`: `{"da-nang/cau": 1}`, city / activity. `bag`: `{"<any id>": 1}` for things found (clues, postcards, dishes). Both: once in, always in.
- `best`: `{"<any id>": number}`, the highest wins (level, stars, times played).
- `grade` and `city`: the last ones. Ids are saved with the student, so never rename one. Keep the whole under about 40 KB.

## What the app expects: window.TRAVEL
- `G.city`, `G.grade`, `G.done`, `C` (loaded cities by id), `city(def)`, `load()` (loads the cities of `G.grade`), `open('home' | 'trip', city)`.
- `sync(data)`: another device saved something; take it in without disturbing an open activity.
- `busy`: `true` while a reload would hurt (activity, film, animation). Without it the app guesses from `G.tab`.
- `document.body.dataset.ready = 1` when the first screen stands.

## Rules that keep the app healthy
- No page navigation and no `localStorage` in the shell. No library from another site.
- Notch and home bar: write `env(safe-area-inset-top)` as usual; the tool turns it into a value the frame really gets.
- A city's pictures load when that city is opened, never all at once. The map may use small thumbnails.
- When the page is hidden or `prefers-reduced-motion` is set, stop 3D and long movement.
- Tests: `tests/screens/screens.mjs`, `trips()` opens screens through `TRAVEL.open(...)` and `G`. Change it with the shell. A screen that scrolls under a fixed bar needs class `scr`.

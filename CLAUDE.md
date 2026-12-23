# Hạt Đậu phiêu lưu

- `main` deploys to the live app at once. Merge only when the owner says so.
- Before asking to merge any change to `public/`, run the screen check and fix what it reports:
  `cd tests/screens && npm install && node run.mjs` (see `tests/screens/README.md`). A new screen gets a line in `screens.mjs`.
- All styles share one page, so a class name used twice breaks both places (Dec 2026: the gift row and the garden were both `.gw`,
  and the gifts ended up pinned on top of each other). Before adding a class, search `public/` for it; give new parts their own prefix.
- Every change to `public/` needs a new `V` in `public/sw.js`, and `window.__ver` in `public/index.html` set to the time of the change.
- Children's saved data (`ddp-*`, `dd2-*`, `dd-*` in localStorage) must keep its meaning.

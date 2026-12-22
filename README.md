# Hạt Đậu phiêu lưu

Vietnamese math adventure for kids aged 5–8. Static app plus a small sync API, on one Cloudflare Worker.

- `public/` – the built web app (installable, works offline)
- `src/worker.js` – `/api/family`: progress sync by family code, one SQLite-backed Durable Object per family
- `wrangler.jsonc` – assets, Durable Object, rate limits and the `dau.bunchuyenthanhly.com` domain

Every push to `main` deploys.

## What the server stores

Child nicknames and learning progress only. Photos, videos and birthdays never leave the device.
The family code is the only credential; objects are addressed by its SHA-256, so the code itself is not stored.
Families that are not used for 400 days are removed automatically.

## Run locally

```
npx wrangler dev
```

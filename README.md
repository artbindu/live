# live

**Public** GitHub repo — site and deployment target for [artbindu-app](https://github.com/artbindu-app) demos. See [SECURITY.md](SECURITY.md) for what must not be committed.

**GitHub Pages:** [https://artbindu-app.github.io/live/](https://artbindu-app.github.io/live/)

## What lives here

| Path | Source repo | Served by Pages? |
|------|-------------|------------------|
| `/` (chooser), `dashjs/`, `bitmovin/`, `rxplayer/`, `hls/` | [ott_player_integration](https://github.com/artbindu-app/ott_player_integration) | Yes |
| `stockmarket/` | [StockMarket2026](https://github.com/artbindu-app/StockMarket2026) | No — Node standalone bundle only (run on a host with `node server.js`) |

Content under `main` is pushed by GitHub Actions in those repos using the `DEPLOY_LIVE_REPO` secret. This repo’s **Deploy static content to Pages** workflow publishes everything except `stockmarket/` and `.github/` to GitHub Pages.

## GitHub settings (one-time)

In **Settings → Pages**, set **Build and deployment** source to **GitHub Actions** (not “Deploy from a branch”).

No `DEPLOY_LIVE_REPO` secret is required **on this repository** (only on the private/source repos that push here).

Because `live` is public, only static OTT content is meant for broad web access via Pages. The `stockmarket/` folder (if present) is a **public** clone of the Node bundle — not your live portfolio data.
# Security — public repository

This repository is **public**. Anything committed to `main` can be cloned by anyone.

## Safe to publish here

- Static OTT player demos (`index.html`, `dashjs/`, `bitmovin/`, `rxplayer/`, `hls/`)
- Built Smart Stock Analyzer **standalone** under `stockmarket/` (compiled server bundle only — no runtime secrets)

## Never commit to this repo

- `.env` or any `AUTH_*` credentials
- `data/` (portfolios, watchlists, cached stocks, charge profiles, `settings.json`)
- Personal or production API keys
- Deploy tokens (`DEPLOY_LIVE_REPO` lives only in source repos’ GitHub Actions secrets)

Deploy workflows must not copy `StockMarket2026/data/` into `live`. Real app data belongs on the Node host filesystem or a private volume, not in git.

## Who can write

Only workflows (or people) with a token that has **write** access to `artbindu-app/live` can push. Forks and anonymous users cannot deploy to this repo without that credential.

## Smart Stock Analyzer on a public repo

Publishing `stockmarket/` makes the **build artifact** public, not your portfolio. Anyone can download and run their own instance; they still need their own `AUTH_*` env vars and empty or local `data/`.

If the standalone bundle should stay private, deploy Stock Market to a **private** repository or to **Release assets** instead of `live/stockmarket/`.
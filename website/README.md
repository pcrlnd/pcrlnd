# pcroland website

Personal site for pcroland, built with Vite + React + TypeScript and the same
shadcn preset (`base-lyra`, zinc) as the deew website.

## Develop

```sh
cd app
npm install
npm run dev
```

## Build

```sh
cd app
npm run build
```

This writes `../index.html` and the hashed files in `../assets/` (JS, CSS,
fonts), and copies `app/public/*` next to them. Commit all of them together
with the source.

Pushing changes under `website/` to `main` deploys it to https://pcro.land/ via
`.github/workflows/website.yaml`. The workflow publishes the committed build
rather than building, so rebuild before committing.

The deploy step also downloads `hdsync-install` and `hdsync-install.ps1` from
the `install/` directory of pcrlnd/hdsync (`main`) into the published site, so
they are served at https://pcro.land/hdsync-install(.ps1).
`.github/workflows/hdsync-install.yaml` checks hourly whether the live copies
differ from upstream and, if so, re-runs the website workflow (it can also be
run by hand).

The page must be served over HTTP (e.g. `npm run preview`, or
`python3 -m http.server` in `website/`); opening it from disk does not work.

## Regenerate the e-mail image

The e-mail address on the page is drawn as vector outlines (no text in the
source or the build). To regenerate `app/src/components/email-address.tsx`:

```sh
cd app
python3 -m venv .venv && .venv/bin/pip install uharfbuzz fonttools brotli
.venv/bin/python scripts/text-to-svg.py '<address>' src/components/email-address.tsx
npm run format
```

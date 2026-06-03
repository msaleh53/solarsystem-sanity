# Solar System Web (Astro)

Public frontend for the solar system content experience. Fetches `solarSystem` and `celestialBody` documents from Sanity via [`@sanity/astro`](https://github.com/sanity-io/sanity-astro).

## Setup

```bash
npm install
cp .env.example .env   # optional — defaults match apps/studio
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Environment

| Variable | Default |
|----------|---------|
| `PUBLIC_SANITY_PROJECT_ID` | `qqwonwiw` |
| `PUBLIC_SANITY_DATASET` | `production` |

## Scripts

- `npm run dev` — development server
- `npm run build` — static production build
- `npm run preview` — preview production build

Studio lives in `../studio` (separate app).

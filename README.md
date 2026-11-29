# superbear1859 — Arcade & Comics

The official landing page for all browser games and animated comics created by **superbear1859**, hosted on GitHub Pages at [https://superbear1859.github.io/](https://superbear1859.github.io/).

## Structure

```text
superbear1859.github.io/
├── index.html          # Dark arcade showcase + warm-paper Weird Guy Comics spotlight
├── games.json          # Single source of truth manifest for all games
├── .nojekyll           # Serves static files directly on GitHub Pages
├── assets/
│   ├── styles.css      # Zero-CDN responsive styles (dark arcade + comic paper theme)
│   ├── app.js          # Renders games.json & syncs latest comics from /weird-guy-comics/volumes.json
│   ├── favicon.svg     # Custom bear-arcade emblem
│   └── thumbs/         # Captured 16:9 gameplay thumbnails
└── README.md
```

## Adding New Games or Comics

- **Add a game**: Save a 16:9 gameplay screenshot to `assets/thumbs/<slug>.jpg` and add one entry to `games.json`.
- **Add a comic volume**: Publish the new volume in `weird-guy-comics/volumes.json` — this landing page automatically fetches `/weird-guy-comics/volumes.json` to update the total volume count and Latest Issues shelf.
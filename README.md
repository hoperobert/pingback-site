# pingback.dev

The site for [Pingback](https://github.com/hoperobert/pingback): React and Vite, built to static files
and served from a Cloudflare Worker.

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

Every push to `main` is built and deployed by Buildkite (pipeline **Pingback site**,
`.buildkite/pipeline.yml`) on hope1. Pull requests are built only.

- `src/content.js` holds what the page says; `src/App.jsx` lays it out.
- `src/styles/` is the design: `tokens.css` (colours, type, spacing), `base.css`, `site.css`.
- `public/img/` holds the screenshots, taken from Pingback with demo data.

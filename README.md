# Cache File PWA

A minimal React app with a service worker that precaches its static files during
installation.

## Run locally

```sh
npm install
npm run dev
```

The service worker is registered in production builds. To try the production
version locally:

```sh
npm run build
npm run preview
```

The build keeps the JavaScript and CSS at `/assets/index.js` and
`/assets/index.css` to match the paths in `public/sw.js`.

# Deploying Blueprint UI docs

The docs site is an Angular 20 application with SSR + static prerendering
(`outputMode: server`). `ng build` produces:

```
dist/blueprint-ui/
├── browser/   # static client assets (also contains 27 prerendered routes)
└── server/    # server.mjs — the SSR/Node entry
```

Because every route is prerendered, you can deploy as a **Node SSR app** or as a
**fully static site** — pick whichever your host supports.

## Option A — Vercel (recommended)

A `vercel.json` is included using Vercel's Angular preset.

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Vercel, "Add New Project" → import the repo.
3. Vercel auto-detects Angular and runs `ng build`. No extra config needed.
4. Deploy. SSR routes are served by Vercel's Node runtime; prerendered routes
   are served statically.

CLI alternative:

```bash
npm i -g vercel
vercel            # preview
vercel --prod     # production
```

## Option B — Any Node host (Render, Railway, Fly, a VPS)

```bash
npm ci
npm run build
node dist/blueprint-ui/server/server.mjs   # serves on PORT (default 4000)
```

Set the `PORT` env var as needed and put it behind your reverse proxy.

## Option C — Static-only hosting (Netlify, GitHub Pages, S3/CDN)

All routes are prerendered, so the `browser/` folder can be served as a static
site. For a pure static build without the Node server, set
`"outputMode": "static"` in `angular.json` (under the build options), then:

```bash
ng build
# deploy the contents of dist/blueprint-ui/browser
```

On Netlify: build command `ng build`, publish directory
`dist/blueprint-ui/browser`. Add a SPA fallback (`/* -> /index.html 200`) if you
turn off prerendering.

## Publishing the component library

The library is independent of the docs site:

```bash
ng build @blueprint-ui/core
cd dist/blueprint-ui/core
npm publish --access public
```

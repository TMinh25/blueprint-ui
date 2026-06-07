# Blueprint UI

> Build Angular applications with confidence.

A modern, Angular-first design system & component library — accessible, themeable
and production-ready. This repository contains both the publishable component
library (`@blueprint-ui/core`) and the documentation website.

## Tech stack

Angular 20 · Standalone Components · Signals · Angular CDK · SCSS · SSR · TypeScript (strict).

## Project structure

```
.
├── src/                              # Documentation website (Angular SSR app)
│   ├── app/
│   │   ├── pages/home/               # Landing page
│   │   └── docs/                     # Docs layout + component pages
│   └── styles.scss
├── projects/blueprint-ui/core/       # @blueprint-ui/core — the component library
│   ├── src/lib/
│   │   ├── tokens/                   # Type-safe design tokens
│   │   ├── theme/                    # Signal-based theme engine (light/dark/HC)
│   │   └── components/               # button, input, card, badge
│   └── styles/                       # CSS-variable tokens + global stylesheet
└── ROADMAP.md                        # Phased implementation plan
```

## Getting started

```bash
npm install
npm start                 # dev server → http://localhost:4200
npm run build             # production SSR build of the docs site
npm test                  # run unit tests (Vitest + jsdom, headless)
ng build @blueprint-ui/core   # build the publishable library → dist/
```

> Requires `@angular/cdk` — installed automatically by `npm install`.

## What's built

- **Design tokens** — colors, typography, spacing, radius, shadows as CSS custom
  properties (`--bp-*`) plus type-safe TS objects.
- **Theme engine** — `ThemeService` (Signals, SSR-safe) with light / dark /
  high-contrast modes, persisted and OS-aware.
- **Layout primitives** — `bpBox`, `bpFlex`, `bpStack`, `bpGrid`, `bpContainer`.
- **Forms** — `Button`, `Input`, `Select`, `Checkbox`, `Switch`, `Radio`
  (+ `RadioGroup`), forms-integrated via ControlValueAccessor.
- **Data display** — `Card`, `Badge`, `Avatar`, `Accordion`, `Table`.
- **Navigation** — `Tabs` (roving keyboard), `Breadcrumb`, `Menu` (CDK Overlay).
- **Feedback** — `Alert`, `Spinner`, `Progress`, `ToastService` (CDK Overlay).
- **Overlay** — `Tooltip`, `Popover`, `Dialog`, `Drawer` — all CDK-powered with
  focus management.
- **Theme Builder** — visual editor (brand color, radius, spacing) with live
  preview and exportable theme.
- **Docs site** — landing page, docs shell (sidebar nav, theme toggle), a
  Foundations tokens page, a documentation page per component (examples, API
  reference, accessibility notes; Button has a live playground), and a
  ⌘K command-palette search. All routes lazy-loaded and SSR-prerendered
  (27 static routes; initial transfer ~95 kB).

## Using the library in another app

```ts
import { Button, ThemeService } from '@blueprint-ui/core';
```
```scss
@use '@blueprint-ui/core/styles/blueprint';
```

## Testing

Unit tests run on **Vitest + jsdom** (headless, no browser needed) via Angular's
unit-test builder:

```bash
npm test
```

## Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for Vercel, Node-host and static-only
options. A `vercel.json` is included.

## What's next

The component set, docs (every page written), theme builder, search, tests and
deployment config are complete. Future roadmap items (Icons, Charts, Data grid,
CLI, Storybook, Figma tokens) are tracked in [`ROADMAP.md`](./ROADMAP.md).
```

# Blueprint UI — Execution Plan (closing the Chakra UI gap)

Source of truth for *what* is missing: [`COMPONENT-PARITY.md`](./COMPONENT-PARITY.md)
(compared against Chakra UI v3.35.0). This file is the *how* — an actionable,
trackable plan to build the remaining components.

**State today:** 27 components shipped · ~63 worth building · ~9 are React-isms
with Angular-native equivalents (skip — see parity doc).

---

## Working conventions (apply to every component)

**Location**
- Library code: `projects/blueprint-ui/core/src/lib/components/<name>/<name>.ts` (+ `.scss`).
- Export from `projects/blueprint-ui/core/src/lib/.../public-api.ts` (grouped section).
- Docs page: `src/app/docs/pages/<name>-page.ts` (inline template, reuse global `.docs-page` styles).
- Add route in `src/app/app.routes.ts`, nav link in `src/app/docs/docs-layout.ts`,
  and an entry in the search index `src/app/shared/search.ts`.
- Unit test: `src/tests/<name>.spec.ts` importing from `@blueprint-ui/core`
  (NOT collocated in the lib — the Vitest unit-test builder won't discover those).

**Definition of Done (per component)**
- [ ] Standalone component/directive, `OnPush`, signal inputs/outputs.
- [ ] Token-driven styles only (`--bp-*`), no hard-coded colors/sizes.
- [ ] Accessibility: semantic HTML, ARIA, keyboard, visible focus, reduced-motion.
- [ ] Boolean inputs use `transform: booleanAttribute`.
- [ ] CDK for overlay/focus/keyboard behavior where applicable.
- [ ] Exported in `public-api.ts`.
- [ ] Docs page (overview · examples · API table · a11y notes).
- [ ] Unit test in `src/tests/` (passes via `npm test`).
- [ ] `ng build`, `ng build @blueprint-ui/core` and `npm test` all green.

**Verify loop** (sandbox copy at `/tmp/bp`): `ng build` → `ng build @blueprint-ui/core` → `ng test`.

---

## Phase 8 — Quick wins (S-tier) ✅ do first

Mostly presentational. Target ~40 components; biggest parity gain per hour.

**Typography (new group + docs section)** ✅ shipped (Batch 1)
- [x] Text — `bp-text` (size/weight/color/truncate tokens)
- [x] Heading — `bp-heading` (level + size, `role="heading"` + `aria-level`)
- [x] Link — `bpLink` directive (variants: underline/plain/hover)
- [x] Code — `bp-code` (inline)
- [x] Kbd — `bp-kbd`
- [x] Em — `bp-em` · Mark — `bp-mark`
- [x] Highlight — `bp-highlight` (highlight query in text)
- [x] Blockquote — `bp-blockquote`
- [x] List — `bp-list` / `bp-list-item` (ordered/unordered/marker)
- [x] Link Overlay — `bpLinkOverlay` (stretched link)
- [x] Prose — `bp-prose` wrapper (styles in `styles/_typography.scss`)

**Layout**
- [ ] Separator — `bp-separator` (horizontal/vertical, with label)
- [ ] Center — `bpCenter` · Center (Absolute) — `bpAbsoluteCenter`
- [ ] Aspect Ratio — `bpAspectRatio`
- [ ] Float — `bpFloat` · Group — `bpGroup` (attached children)
- [ ] SimpleGrid — `bpSimpleGrid` (responsive columns/minChildWidth)
- [ ] Wrap — `bpWrap` · Bleed — `bpBleed`

**Buttons**
- [ ] Close Button — `bp-close-button`
- [ ] Icon Button — `bp-icon-button`
- [ ] Download Trigger — `bpDownloadTrigger`

**Forms**
- [ ] Textarea — dedicated `bp-textarea` (autosize option)
- [ ] Field — `bp-field` (label + help + error wrapper, wires aria-describedby)
- [ ] Fieldset — `bp-fieldset`
- [ ] Password Input — `bp-password-input` (show/hide toggle)
- [ ] Color Swatch — `bp-color-swatch`

**Feedback**
- [ ] Status — `bp-status` (dot + label)
- [ ] Empty State — `bp-empty-state`
- [ ] Skeleton — `bp-skeleton` (text/circle/rect, shimmer)

**Data display**
- [ ] Tag — `bp-tag` (closable)
- [ ] Stat — `bp-stat` (label/value/delta)
- [ ] Image — `bp-image` (fallback/skeleton)
- [ ] Data List — `bp-data-list`
- [ ] Clipboard — `bp-clipboard` (copy button + feedback)
- [ ] Timeline — `bp-timeline`
- [ ] Marquee — `bp-marquee`

**Overlay / Disclosure / Utilities**
- [ ] Toggle Tip — `bp-toggle-tip` (popover that looks like a tooltip)
- [ ] Collapsible — `bp-collapsible`
- [ ] Visually Hidden — `bpVisuallyHidden`
- [ ] Skip Nav — extract shell skip-link into `bp-skip-nav`
- [ ] Checkmark — `bp-checkmark` · Radiomark — `bp-radiomark`

**Phase 8 wrap-up**
- [ ] Add "Typography" docs nav group + pages; wire all routes + search entries.
- [ ] Build + test green.

---

## Phase 9 — Medium components (M-tier)

Stateful, keyboard-driven, CDK-backed. Each: full a11y + tests.

**Forms**
- [ ] Number Input (stepper, min/max/step, keyboard, CVA)
- [ ] Pin Input (OTP, auto-advance, paste, CVA)
- [ ] Slider (drag + arrow keys, min/max/step, CVA)
- [ ] Rating (keyboard, half values, CVA)
- [ ] Tags Input (add/remove, keyboard, CVA)
- [ ] Editable (inline edit/confirm/cancel)
- [ ] File Upload (drag-drop, CDK, progress)
- [ ] Checkbox Card · Radio Card · Segmented Control

**Collections / Overlay / Disclosure / Feedback / Data**
- [ ] Listbox (CDK `ListKeyManager`, single/multi)
- [ ] Hover Card · Action Bar · Overlay Manager (imperative overlay service)
- [ ] Steps (stepper) · Pagination
- [ ] Progress Circle (SVG, determinate/indeterminate)
- [ ] Icon — icon registry + `bp-icon`
- [ ] QR Code (lib, e.g. `qrcode`) · Scroll Area (custom scrollbars)

---

## Phase 10 — Complex components (L-tier) — schedule individually

Each rivals several S-tier components; some need external libraries.
- [ ] Select (custom, searchable, CDK overlay listbox, CVA)
- [ ] Combobox (autocomplete; builds on Listbox)
- [ ] Tree View (CDK Tree, keyboard, selection)
- [ ] Calendar (date grid, keyboard, range)
- [ ] Date Picker (Calendar + input + overlay)
- [ ] Color Picker (area/hue/swatches, CVA)
- [ ] Splitter (resizable panes, CDK drag)
- [ ] Carousel (slides, autoplay, keyboard, a11y)
- [ ] Code Block (Shiki, build-time highlight)
- [ ] Rich Text Editor (Tiptap integration)

---

## Phase 11 — i18n & finalize
- [ ] FormatNumber (wrap `Intl.NumberFormat` / `DecimalPipe`)
- [ ] FormatByte util
- [ ] Document Angular-native equivalents for Chakra utilities
      (Portal→CDK, For→`@for`, Show→`@if`, ClientOnly→`afterNextRender`,
      Presence→Angular animations, Theme→`ThemeService`).
- [ ] Update README + COMPONENT-PARITY status columns.

---

## Suggested batch order (each batch = build → docs → tests → verify)

1. Typography group (Phase 8) — establishes the new docs section.
2. Layout primitives (Phase 8).
3. Buttons + Forms helpers (Phase 8).
4. Feedback + Data display (Phase 8) → **milestone: ~67 components, build/test green**.
5. Phase 9 Forms (Number/Pin/Slider/Rating/Tags/Editable/File/Cards/Segmented).
6. Phase 9 Collections/Overlay/Disclosure/Data.
7. Phase 10 one component per batch.
8. Phase 11 cleanup + parity doc update.

## Risks / notes
- Don't re-implement React-only utilities — document the Angular-native mapping.
- L-tier may pull in deps (`qrcode`, Shiki, Tiptap, a date lib) — add as needed,
  keep them out of the core library's hard dependencies where possible.
- Keep the initial docs bundle lean; every page stays lazy-loaded + prerendered.

# Blueprint UI — Handoff

> Mục đích: tài liệu bàn giao để tiếp tục dự án bằng **Claude Code** (hoặc bất kỳ
> dev nào). Đọc file này + [`plan.md`](./plan.md) + [`COMPONENT-PARITY.md`](./COMPONENT-PARITY.md)
> là đủ để bắt tay làm việc ngay.

_Cập nhật: 2026-06-07_

---

## 1. Trạng thái hiện tại

**Đang ở: Phase 8 — Batch 1 (Typography) đã ship. Tiếp theo: Batch 2 (Layout primitives).**

> ⚠️ **Lưu ý môi trường:** registry npm bị chặn bởi network policy của environment này
> (403 khi `npm install` / `yarn install`), nên KHÔNG cài được `node_modules` và KHÔNG
> chạy được verify loop (`ng build` / `npm test`) trong session vừa rồi. Code Batch 1 viết
> bám sát convention nhưng **chưa được build/test xác nhận** — cần chạy lại verify loop khi
> môi trường có mạng (hoặc registry được allowlist).

**Batch 1 — Typography (13 components/directives) đã thêm:**
Text, Heading, Link (`bpLink`), Link Overlay (`bpLinkOverlay`), Code, Kbd, Em, Mark,
Highlight, Blockquote, List/ListItem, Prose. Source gộp trong
`projects/blueprint-ui/core/src/lib/components/typography/typography.ts`; styles global ở
`projects/blueprint-ui/core/styles/_typography.scss` (import trong `blueprint.scss`).
Docs: 1 page gộp `/docs/components/typography` + nav group "Typography" + search entry +
test `src/tests/typography.spec.ts`.

---

**Trạng thái trước đó: cuối Phase 7.**

- **27 components đã ship** (xác nhận trong `projects/blueprint-ui/core/src/public-api.ts`):
  Box/Flex/Stack/Grid/Container · Button, Input, Select (native), Checkbox, Switch,
  Radio · Card, Badge, Avatar, Accordion, Table · Tabs, Breadcrumb, Menu · Alert,
  Spinner, Progress, Toast · Tooltip, Popover, Dialog, Drawer.
- **Docs site hoàn chỉnh**: getting-started, foundations (tokens/colors/typography),
  theming (builder/dark-mode/custom-themes), guides, và 1 trang docs/component.
- **Theme engine**: 3 theme qua `data-bp-theme` — `light` / `dark` / `hc` (high contrast),
  reduced-motion support. Tokens ở `projects/blueprint-ui/core/styles/_tokens.scss`.
- **Search index** (`src/app/shared/search.ts`) + nav (`src/app/docs/docs-layout.ts`) đồng bộ với routes.
- **Tests**: Vitest, hiện có `alert, badge, button, checkbox, theme, tokens` specs trong `src/tests/`.

**Phase 8 CHƯA bắt đầu** — chưa có component nào của Typography/Layout-extra/Tag/Skeleton...
trong `projects/blueprint-ui/core/src/lib/components/`.

> Lưu ý: `src/app/docs/pages/typography-page.ts` là trang **Foundations → Typography**
> (font scale), KHÔNG phải nhóm component Typography của Phase 8.

---

## 2. Kiến trúc & vị trí file

Angular CLI multi-project workspace. Library publish dưới tên `@blueprint-ui/core`.

| Thành phần | Đường dẫn |
|---|---|
| Source library | `projects/blueprint-ui/core/src/lib/components/<name>/<name>.ts` (+ `.scss`) |
| Public API (export) | `projects/blueprint-ui/core/src/public-api.ts` |
| Design tokens | `projects/blueprint-ui/core/styles/_tokens.scss` |
| Docs app | `src/app/` |
| Docs page 1 component | `src/app/docs/pages/<name>-page.ts` (inline template) |
| Routes | `src/app/app.routes.ts` |
| Nav sidebar | `src/app/docs/docs-layout.ts` (`nav: NavGroup[]`) |
| Search index | `src/app/shared/search.ts` (`INDEX: SearchEntry[]`) |
| Unit tests | `src/tests/<name>.spec.ts` (import từ `@blueprint-ui/core`) |

⚠️ **Tests phải đặt ở `src/tests/`**, KHÔNG collocate trong lib — Vitest unit-test
builder không discover được file test trong lib.

---

## 3. Lệnh build & verify

```bash
npm test                       # ng test blueprint-ui --watch=false  (Vitest)
ng build                       # build docs app (SSR/prerender)
ng build @blueprint-ui/core    # build library
```

**Verify loop bắt buộc trước khi coi component là "done":**
`ng build` → `ng build @blueprint-ui/core` → `npm test` — cả 3 phải xanh.

---

## 4. Convention bắt buộc cho mỗi component (Definition of Done)

- [ ] Standalone component/directive, `ChangeDetectionStrategy.OnPush`, signal inputs/outputs.
- [ ] **Token-driven styles only** (`--bp-*`) — KHÔNG hardcode màu/size.
- [ ] A11y: semantic HTML, ARIA, keyboard, visible focus, reduced-motion.
- [ ] Boolean inputs dùng `transform: booleanAttribute`.
- [ ] Dùng Angular CDK cho overlay/focus/keyboard khi cần.
- [ ] Export trong `public-api.ts` (đúng section nhóm).
- [ ] Docs page: overview · examples · API table · a11y notes.
- [ ] Unit test trong `src/tests/` (pass qua `npm test`).
- [ ] `ng build`, `ng build @blueprint-ui/core`, `npm test` đều xanh.

Khi thêm 1 component phải đụng **5 file**: component (+scss) → `public-api.ts` →
docs page → route (`app.routes.ts`) → nav (`docs-layout.ts`) → search (`search.ts`) → test.

---

## 5. Patterns tham chiếu (copy từ code thật)

### 5a. Presentational component (mẫu: Badge)
`projects/blueprint-ui/core/src/lib/components/badge/badge.ts`

```ts
import { Component, ChangeDetectionStrategy, input, computed, booleanAttribute } from '@angular/core';

export type BpBadgeColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type BpBadgeVariant = 'solid' | 'subtle' | 'outline';

@Component({
  selector: 'bp-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { '[class]': 'classes()' },
  styleUrl: './badge.scss',
})
export class Badge {
  readonly color = input<BpBadgeColor>('primary');
  readonly variant = input<BpBadgeVariant>('subtle');
  readonly pill = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() => ({
    'bp-badge': true,
    [`bp-badge--${this.color()}`]: true,
    [`bp-badge--${this.variant()}`]: true,
    'bp-badge--pill': this.pill(),
  }));
}
```

### 5b. Directive layout (mẫu: BpFlex)
`projects/blueprint-ui/core/src/lib/components/layout/layout.ts` — dùng `host` style bindings + `computed()`,
helper `space(n) => var(--bp-space-${n})`. Nhiều component Phase 8 (Center, Float, Group, Wrap, SimpleGrid)
nên làm dạng **directive** giống đây.

### 5c. Docs page (mẫu: BadgePage)
`src/app/docs/pages/badge-page.ts` — `standalone`, `OnPush`, inline template, bọc
`<article class="docs-page bp-prose">`, có `<h2>` examples + `<table class="api-table">`.

### 5d. Unit test (mẫu)
`src/tests/badge.spec.ts` — import từ `@blueprint-ui/core`, dùng `TestBed.createComponent`,
test class output + `setInput('pill', '')` cho booleanAttribute.

---

## 6. Tokens có sẵn (dùng, đừng tự chế)

- **Màu semantic**: `--bp-primary[-hover|-active|-soft]`, `--bp-secondary`, `--bp-success`,
  `--bp-warning`, `--bp-danger[-hover]`, mỗi cái có `-soft`.
- **Surface/text**: `--bp-background`, `--bp-surface`, `--bp-surface-raised`, `--bp-border`,
  `--bp-border-strong`, `--bp-text`, `--bp-text-muted`, `--bp-text-inverse`, `--bp-focus-ring`.
- **Typography**: `--bp-font-sans`, `--bp-font-mono`, `--bp-fs-display|h1..h6|body|body-lg|caption|label|code`,
  `--bp-fw-regular|medium|semibold|bold`, `--bp-lh-tight|normal`.
- **Spacing**: `--bp-space-1..9` (4 → 96px). **Radius**: `--bp-radius-xs|sm|md|lg|xl|full`.
- **Shadow**: `--bp-shadow-sm|md|lg`. **Motion**: `--bp-transition`, `--bp-transition-fast`.

---

## 7. Việc tiếp theo — Phase 8 (S-tier, ~40 components)

Thứ tự batch đề xuất (mỗi batch = build → docs → tests → verify):

1. **Typography** (group + docs section mới): Text, Heading, Link, Code, Kbd, Em, Mark,
   Highlight, Blockquote, List/ListItem, Link Overlay, Prose.
   → Phải thêm nav group "Typography" + routes + search entries.
2. **Layout primitives**: Separator, Center, AbsoluteCenter, AspectRatio, Float, Group,
   SimpleGrid, Wrap, Bleed.
3. **Buttons + Forms helpers**: Close Button, Icon Button, Download Trigger, Textarea,
   Field, Fieldset, Password Input, Color Swatch.
4. **Feedback + Data display**: Status, Empty State, Skeleton, Tag, Stat, Image, Data List,
   Clipboard, Timeline, Marquee → **milestone: ~67 components, build/test xanh**.
5. Utilities: Toggle Tip, Collapsible, Visually Hidden, Skip Nav, Checkmark, Radiomark.

Chi tiết đầy đủ checklist trong [`plan.md`](./plan.md) (Phase 8). Phase 9 (M-tier stateful),
Phase 10 (L-tier phức tạp), Phase 11 (i18n + finalize) ở các section sau trong cùng file.

---

## 8. Risks / lưu ý

- **Đừng re-implement React-only utilities** (Portal, For, Show, ClientOnly, Presence...) —
  document mapping sang Angular-native (CDK, `@for`, `@if`, `afterNextRender`, animations, `ThemeService`).
- L-tier (Phase 10) có thể kéo deps ngoài (`qrcode`, Shiki, Tiptap, date lib) — thêm khi cần,
  giữ chúng **ngoài** hard dependencies của core lib nếu được.
- Mỗi docs page giữ **lazy-loaded + prerendered**, bundle docs gọn.
- Repo hiện **chưa init git** — nên `git init` + commit baseline trước khi làm Phase 8 để dễ rollback.

---

## 9. Gợi ý prompt khởi động cho Claude Code

> "Đọc `handoff.md` và `plan.md`. Tôi đang ở đầu Phase 8. Bắt đầu Batch 1 (Typography group):
> build từng component theo Definition of Done, thêm docs page + route + nav + search entry + unit test,
> rồi chạy `ng build && ng build @blueprint-ui/core && npm test` cho tới khi xanh. Làm tuần tự,
> báo cáo sau mỗi component."

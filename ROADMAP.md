# Blueprint UI — Roadmap & Implementation Plan

> Angular-first design system & component library (inspired by Chakra UI).
> Tagline: *Build Angular applications with confidence.*

**Trạng thái:** Planning. Chưa viết code. Bản kế hoạch này cần được duyệt trước khi bắt tay Phase 1.

---

## 0. Quyết định nền tảng (cần chốt trước khi code)

| Vấn đề | Khuyến nghị | Trade-off |
|---|---|---|
| **Monorepo tooling** | **Nx workspace** | Nx hỗ trợ nhiều publishable libs (`core`, `icons`, `charts`, `themes`, `cli`) + build cache + dependency graph → đúng với tham vọng "ecosystem" trong spec. Trade-off: learning curve & config nhiều hơn Angular CLI thuần. Nếu muốn đơn giản tối đa cho 1 người → Angular CLI workspace cũng đủ cho giai đoạn đầu, nhưng sẽ phải refactor khi tách package. |
| **Syntax highlight** | **Shiki** (build-time) | Chất lượng cao (grammar của VS Code), output HTML tĩnh → không tốn JS runtime, tốt cho SSR/Lighthouse. Trade-off: nặng hơn lúc build so với PrismJS (runtime nhẹ nhưng highlight kém hơn). |
| **Docs search** | **Local index** (FlexSearch/Fuse + JSON prebuilt) | Không phụ thuộc dịch vụ ngoài, miễn phí, chạy offline. Trade-off: Algolia DocSearch mạnh hơn về relevance & scale nhưng cần đăng ký + phụ thuộc network. |
| **Hosting/Deploy** | **Vercel** (hoặc Netlify) | Angular SSR cần Node runtime; Vercel hỗ trợ Angular SSR tốt. *Không tìm thấy connector "Hatchable"* — cần bạn xác nhận lại tên nền tảng. |
| **Test** | Vitest/Jest (unit) + Playwright + axe-core (a11y/e2e) | A11y là first-class theo spec → cần test tự động, không kiểm thủ công. |

**Cấu trúc repo đề xuất (Nx):**
```
blueprint-ui/
├── apps/
│   └── docs/              # website tài liệu (Angular SSR)
├── libs/
│   ├── tokens/            # design tokens (TS + CSS vars), publishable
│   ├── theme/             # theme engine (Signals, light/dark/HC)
│   ├── core/              # @blueprint-ui/core — components
│   └── icons/             # (tương lai) @blueprint-ui/icons
└── tools/                 # generators, scripts
```

---

## Nguyên tắc xuyên suốt
- **Mỗi component "Done" =** template + a11y (ARIA/keyboard/focus) + variants/sizes/states + unit test + trang docs + entry trong playground. Không có "component rỗng".
- **CDK-first** cho hành vi phức tạp (Overlay, FocusTrap, A11y, Portal) thay vì tự viết.
- **Token-driven**: component chỉ tham chiếu CSS vars, không hardcode màu/size.
- **SSR-safe**: tránh truy cập `window`/`document` trực tiếp; theme không bị "flash".

---

## Phase 1 — Foundation: Tokens + Theme Engine
**Mục tiêu:** Nền tảng để mọi component kế thừa.
- Token architecture: colors, typography (Display→Caption/Label/Code), spacing (4→96), radius (xs→full), shadows, z-index.
- Hai lớp: CSS custom properties (`--bp-*`) + TS token objects (type-safe).
- `ThemeService` dùng Signals: light / dark / high-contrast; lưu lựa chọn; SSR-safe (no FOUC).
- Global styles + reset + utility layer cơ bản.
- **Done khi:** đổi theme runtime hoạt động, dark mode không flash khi SSR.

## Phase 2 — Primitives + 2 component mẫu chuẩn
**Mục tiêu:** Chốt "authoring pattern" để nhân rộng.
- Layout primitives: `Box`, `Flex`, `Stack`, `Grid`, `Container`.
- `Button` + `Input` hoàn chỉnh (variants, sizes, states, loading/disabled, full a11y, test).
- Tài liệu hoá quy ước API (Inputs/Outputs naming, signal inputs, `host` bindings).
- **Done khi:** có 1 component được coi là "khuôn mẫu vàng" để copy pattern.

## Phase 3 — Mở rộng component (theo batch)
Mỗi batch xong trọn vẹn rồi mới sang batch sau:
1. **Forms:** Textarea, Select, Checkbox, Radio, Switch.
2. **Data display:** Card, Badge, Avatar, Accordion, Table.
3. **Feedback:** Alert, Toast, Spinner, Progress.
4. **Overlay (CDK Overlay):** Tooltip, Popover, Dialog, Drawer.
5. **Navigation:** Tabs, Breadcrumb, Menu.

## Phase 4 — Documentation site
- App shell: docs layout (left nav + main + right TOC), dark mode toggle.
- Landing page: hero (logo, tagline, install command, CTA), features, component showcase, ecosystem.
- Component doc template: Overview / Examples / Playground / API Reference / Accessibility.
- Shiki highlight, tabs Preview/Code.
- SSR + SEO meta + lazy-loaded routes (code splitting theo route).

## Phase 5 — Playground + Theme Builder
- Playground: controls (Variant/Size/Color/Disabled/Loading/Rounded/Elevation) → live preview + sinh code Angular real-time.
- Theme Builder: chỉnh brand color/typography/radius/spacing/dark mode → export object `blueprintTheme`.

## Phase 6 — Search
- Index hoá components/guides/API/theming → JSON prebuilt.
- Instant results, keyboard nav, highlight.

## Phase 7 — Quality & Performance
- Lighthouse targets: Perf 90+ / A11y 95+ / Best Practices 95+ / SEO 95+.
- axe-core audit toàn bộ component; bundle budgets; kiểm SSR perf.

## Phase 8 — Packaging & Deploy
- `npm publish` cho `@blueprint-ui/core` (+ tokens/theme).
- Deploy docs site lên Vercel/Netlify; CI/CD.

---

## MVP cut-line (nếu cần ra mắt sớm)
Phase 1 + Phase 2 + Forms batch + Phase 4 (landing + docs cho các component đã có). Đủ để demo thuyết phục mà không sa lầy.

## Cảnh báo scope (góc nhìn PM)
- **~30 components × (code + a11y + test + docs)** là khối lượng nhiều tháng cho 1 người. Đừng cố "build hết một phát" → sẽ ra skeleton rỗng.
- **Theme marketplace, AI component generation, Charts, Data grid, CLI, Figma tokens, Storybook** → để ở roadmap tương lai, KHÔNG đụng tới ở giai đoạn này (nguy cơ scope creep cao nhất).
- Ưu tiên *chiều sâu* (vài component thật xuất sắc) hơn *chiều rộng* (nhiều component nửa vời).
```

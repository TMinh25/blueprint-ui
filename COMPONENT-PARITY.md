# Blueprint UI ↔ Chakra UI — Component Parity & Plan

Compared against **Chakra UI v3.35.0** (chakra-ui.com). Chakra exposes ~115
items; Blueprint UI currently ships **27 components**. This document maps every
Chakra component to its Blueprint status and lays out a phased plan to close the
gap.

Legend — Status: ✅ done · 🟡 partial · ❌ missing · ⏭️ N/A in Angular.
Effort: **S** (simple, <½ day) · **M** (medium, stateful/keyboard/CDK) · **L** (large, multi-week).

---

## Already shipped (27)

Box, Flex, Stack, Grid, Container · Button, Input, Select (native), Checkbox,
Switch, Radio · Card, Badge, Avatar, Accordion, Table · Tabs, Breadcrumb, Menu ·
Alert, Spinner, Progress, Toast · Tooltip, Popover, Dialog, Drawer.

---

## Gap by category

### Layout
| Chakra | Status | Effort |
|---|---|---|
| Box, Flex, Grid, Stack, Container | ✅ | — |
| Separator | ❌ | S |
| Center | ❌ | S |
| Center (Absolute) | ❌ | S |
| Aspect Ratio | ❌ | S |
| Float | ❌ | S |
| Group | ❌ | S |
| SimpleGrid | ❌ | S |
| Wrap | ❌ | S |
| Bleed | ❌ | S |
| Scroll Area | ❌ | M |
| Splitter | ❌ | L |

### Typography (none shipped)
| Chakra | Status | Effort |
|---|---|---|
| Text, Heading, Link, Code, Kbd, Em, Mark, Highlight, Blockquote, List | ❌ | S each |
| Link Overlay | ❌ | S |
| Prose | 🟡 (CSS class exists) | S |
| Code Block (syntax highlight) | ❌ | M |
| Rich Text Editor (Tiptap) | ❌ | L |

### Buttons
| Chakra | Status | Effort |
|---|---|---|
| Button | ✅ | — |
| Close Button | ❌ | S |
| Icon Button | ❌ | S |
| Download Trigger | ❌ | S |

### Forms
| Chakra | Status | Effort |
|---|---|---|
| Input, Checkbox, Switch, Radio, Select (native) | ✅ | — |
| Textarea (dedicated) | 🟡 (via `bpInput`) | S |
| Field | ❌ | S |
| Fieldset | ❌ | S |
| Password Input | ❌ | S |
| Checkbox Card | ❌ | M |
| Radio Card | ❌ | M |
| Segmented Control | ❌ | M |
| Number Input | ❌ | M |
| Pin Input | ❌ | M |
| Slider | ❌ | M |
| Rating | ❌ | M |
| Tags Input | ❌ | M |
| Editable | ❌ | M |
| File Upload | ❌ | M |
| Color Swatch | ❌ | S |
| Color Picker | ❌ | L |

### Collections
| Chakra | Status | Effort |
|---|---|---|
| Listbox | ❌ | M |
| Select (custom, searchable) | ❌ | L |
| Combobox | ❌ | L |
| Tree View | ❌ | L |

### Overlays
| Chakra | Status | Effort |
|---|---|---|
| Dialog, Drawer, Menu, Popover, Tooltip | ✅ | — |
| Toggle Tip | ❌ | S |
| Hover Card | ❌ | M |
| Action Bar | ❌ | M |
| Overlay Manager | ❌ | M (service) |

### Disclosure
| Chakra | Status | Effort |
|---|---|---|
| Accordion, Breadcrumb, Tabs | ✅ | — |
| Collapsible | ❌ | S |
| Steps | ❌ | M |
| Pagination | ❌ | M |
| Carousel | ❌ | L |

### Feedback
| Chakra | Status | Effort |
|---|---|---|
| Alert, Spinner, Progress, Toast | ✅ | — |
| Status | ❌ | S |
| Empty State | ❌ | S |
| Skeleton | ❌ | S |
| Progress Circle | ❌ | M |

### Data Display
| Chakra | Status | Effort |
|---|---|---|
| Avatar, Badge, Card, Table | ✅ | — |
| Tag | ❌ | S |
| Stat | ❌ | S |
| Image | ❌ | S |
| Data List | ❌ | S |
| Clipboard | ❌ | S |
| Timeline | ❌ | S |
| Marquee | ❌ | S |
| Icon | ❌ | M (icon system) |
| QR Code | ❌ | M (needs a QR lib) |

### Date & Time
| Chakra | Status | Effort |
|---|---|---|
| Calendar | ❌ | L |
| Date Picker | ❌ | L |

### Internationalization
| Chakra | Status | Effort | Note |
|---|---|---|---|
| FormatNumber | ❌ | S | Angular has `DecimalPipe`/`Intl` — thin wrapper |
| FormatByte | ❌ | S | small util |
| LocaleProvider | ⏭️ | — | Use Angular `LOCALE_ID` / i18n |

### Utilities — mostly Angular-native (recommend skip or thin equivalent)
| Chakra | Status | Angular equivalent |
|---|---|---|
| Visually Hidden | ❌ (S) | small directive worth adding |
| Skip Nav | 🟡 | skip-link already in app shell; extract as component |
| Checkmark / Radiomark | ❌ (S) | small visual components |
| Portal | ⏭️ | CDK `Portal` / `cdkPortal` |
| Show / For | ⏭️ | native `@if` / `@for` |
| Presence | ⏭️ | Angular animations |
| ClientOnly | ⏭️ | `afterNextRender` / `isPlatformBrowser` |
| EnvironmentProvider | ⏭️ | Angular DI |
| Theme | ✅ | `ThemeService` already covers this |

---

## Tally

- **Done:** 27
- **Missing & worth building:** ~63
- **N/A in Angular (native equivalents):** ~9

---

## Phased implementation plan

### Phase 8 — Quick wins (S) — biggest parity gain per hour
Typography: Text, Heading, Link, Code, Kbd, Em, Mark, Highlight, Blockquote, List, Prose, Link Overlay.
Layout: Separator, Center, Center (Absolute), Aspect Ratio, Float, Group, SimpleGrid, Wrap, Bleed.
Buttons: Close Button, Icon Button, Download Trigger.
Feedback: Status, Empty State, Skeleton.
Data: Tag, Stat, Image, Data List, Clipboard, Timeline, Marquee.
Forms: Textarea (dedicated), Field, Fieldset, Password Input, Color Swatch.
Overlay: Toggle Tip.
Disclosure: Collapsible.
Utilities: Visually Hidden, Skip Nav, Checkmark, Radiomark.
→ ~40 components, mostly presentational; each with docs page + test.

### Phase 9 — Medium components (M) — stateful / keyboard / CDK
Forms: Number Input, Pin Input, Slider, Rating, Tags Input, Editable, File Upload, Checkbox Card, Radio Card, Segmented Control.
Collections: Listbox.
Overlay: Hover Card, Action Bar, Overlay Manager.
Disclosure: Steps, Pagination.
Feedback: Progress Circle.
Data: Icon (icon system), QR Code, Scroll Area.

### Phase 10 — Complex components (L)
Collections: Select (custom searchable), Combobox, Tree View.
Date & Time: Calendar, Date Picker.
Forms: Color Picker.
Layout: Splitter.
Disclosure: Carousel.
Typography: Code Block (Shiki), Rich Text Editor (Tiptap).

### Phase 11 — i18n & polish
FormatNumber, FormatByte utilities; LocaleProvider guidance; finalize utilities.

---

## Recommendations (PM view)

1. **Don't chase literal 1:1.** Several Chakra utilities are React-isms; Angular
   solves them natively (`@if`, `@for`, CDK Portal, DI). Document the mapping
   instead of re-implementing — listed as ⏭️ above.
2. **Sequence by ROI.** Phase 8 roughly doubles the component count with low risk
   and makes the library feel "complete" for everyday use.
3. **Treat L-tier as projects.** Date Picker, Combobox, Rich Text Editor, Tree
   View and Color Picker each rival several S-tier components combined; scope and
   schedule them individually.
4. **Each new component keeps the "done" bar:** template + a11y + variants/states
   + token-driven styles + docs page + unit test.

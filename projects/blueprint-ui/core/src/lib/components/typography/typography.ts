import {
  Component,
  Directive,
  ChangeDetectionStrategy,
  input,
  computed,
  booleanAttribute,
} from '@angular/core';

export type BpTextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type BpFontWeight = 'regular' | 'medium' | 'semibold' | 'bold';
export type BpTextColor =
  | 'default'
  | 'muted'
  | 'inverse'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger';
export type BpHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type BpHeadingSize = 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type BpLinkVariant = 'underline' | 'plain' | 'hover';
export type BpLinkColor = 'primary' | 'inherit';

/**
 * Blueprint UI Text — token-driven body text with size, weight, color and
 * single-line truncation.
 *
 * @example
 * <bp-text size="lg" weight="semibold" color="muted">Subtitle</bp-text>
 */
@Component({
  selector: 'bp-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { '[class]': 'classes()' },
})
export class BpText {
  readonly size = input<BpTextSize>('md');
  readonly weight = input<BpFontWeight>('regular');
  readonly color = input<BpTextColor>('default');
  readonly truncate = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() => ({
    'bp-text': true,
    [`bp-text--${this.size()}`]: true,
    [`bp-text--w-${this.weight()}`]: true,
    [`bp-text--${this.color()}`]: true,
    'bp-text--truncate': this.truncate(),
  }));
}

/**
 * Blueprint UI Heading — exposes a heading to assistive tech via
 * `role="heading"` + `aria-level` while letting visual size vary independently
 * of semantic level.
 *
 * @example
 * <bp-heading [level]="1" size="display">Welcome</bp-heading>
 */
@Component({
  selector: 'bp-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    role: 'heading',
    '[attr.aria-level]': 'level()',
    '[class]': 'classes()',
  },
})
export class BpHeading {
  readonly level = input<BpHeadingLevel>(2);
  /** Visual size; defaults to match `level`. */
  readonly size = input<BpHeadingSize | null>(null);

  protected readonly classes = computed(() => ({
    'bp-heading': true,
    [`bp-heading--${this.size() ?? `h${this.level()}`}`]: true,
  }));
}

/**
 * Blueprint UI Link — attribute directive for native anchors so routing,
 * `href` and `target` keep working.
 *
 * @example
 * <a bpLink variant="underline" href="/docs">Docs</a>
 */
@Directive({
  selector: 'a[bpLink]',
  host: {
    class: 'bp-link',
    '[class]': 'classes()',
  },
})
export class BpLink {
  readonly variant = input<BpLinkVariant>('hover');
  readonly color = input<BpLinkColor>('primary');

  protected readonly classes = computed(() => ({
    [`bp-link--${this.variant()}`]: true,
    [`bp-link--${this.color()}`]: true,
  }));
}

/**
 * Stretched link — makes an anchor fill its nearest positioned ancestor so an
 * entire card becomes clickable. Mark the container `position: relative`.
 *
 * @example
 * <bp-card style="position:relative">
 *   <a bpLinkOverlay href="/post/1">Read more</a>
 * </bp-card>
 */
@Directive({
  selector: 'a[bpLinkOverlay]',
  host: { class: 'bp-link bp-link-overlay' },
})
export class BpLinkOverlay {}

/** Inline code. */
@Component({
  selector: 'bp-code',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { class: 'bp-code' },
})
export class BpCode {}

/** Keyboard key. */
@Component({
  selector: 'bp-kbd',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { class: 'bp-kbd' },
})
export class BpKbd {}

/** Emphasised (italic) text. */
@Component({
  selector: 'bp-em',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { class: 'bp-em' },
})
export class BpEm {}

/** Marked / highlighted text. */
@Component({
  selector: 'bp-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { class: 'bp-mark' },
})
export class BpMark {}

/**
 * Highlights every occurrence of `query` inside `text` with a `<mark>`.
 * Case-insensitive.
 *
 * @example
 * <bp-highlight text="Hello world" query="wor" />
 */
@Component({
  selector: 'bp-highlight',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'bp-highlight' },
  template: `@for (seg of segments(); track $index) {@if (seg.match) {<mark class="bp-highlight__match">{{ seg.text }}</mark>} @else {{{ seg.text }}}}`,
})
export class BpHighlight {
  readonly text = input('');
  readonly query = input('');

  protected readonly segments = computed<{ text: string; match: boolean }[]>(() => {
    const text = this.text();
    const q = this.query().trim();
    if (!q) return [{ text, match: false }];
    const lower = text.toLowerCase();
    const lq = q.toLowerCase();
    const out: { text: string; match: boolean }[] = [];
    let i = 0;
    while (i <= text.length) {
      const idx = lower.indexOf(lq, i);
      if (idx < 0) {
        if (i < text.length) out.push({ text: text.slice(i), match: false });
        break;
      }
      if (idx > i) out.push({ text: text.slice(i, idx), match: false });
      out.push({ text: text.slice(idx, idx + q.length), match: true });
      i = idx + q.length;
    }
    return out;
  });
}

/** Block quotation. */
@Component({
  selector: 'bp-blockquote',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { class: 'bp-blockquote' },
})
export class BpBlockquote {}

/**
 * List container. Pair with `bp-list-item`.
 *
 * @example
 * <bp-list ordered>
 *   <bp-list-item>First</bp-list-item>
 *   <bp-list-item>Second</bp-list-item>
 * </bp-list>
 */
@Component({
  selector: 'bp-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { role: 'list', '[class]': 'classes()' },
})
export class BpList {
  readonly ordered = input(false, { transform: booleanAttribute });
  /** Show the bullet / number marker. */
  readonly marker = input(true, { transform: booleanAttribute });

  protected readonly classes = computed(() => ({
    'bp-list': true,
    'bp-list--ordered': this.ordered(),
    'bp-list--no-marker': !this.marker(),
  }));
}

/** List item; use inside `bp-list`. */
@Component({
  selector: 'bp-list-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { role: 'listitem', class: 'bp-list-item' },
})
export class BpListItem {}

/**
 * Prose wrapper — applies sensible reading typography to projected long-form
 * HTML (headings, paragraphs, lists, quotes, links).
 */
@Component({
  selector: 'bp-prose',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { class: 'bp-prose' },
})
export class BpProse {}

import { Directive, computed, input } from '@angular/core';

type Align = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
type Justify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

const ALIGN: Record<Align, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  stretch: 'stretch',
  baseline: 'baseline',
};
const JUSTIFY: Record<Justify, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  between: 'space-between',
  around: 'space-around',
  evenly: 'space-evenly',
};

const space = (n: number | null): string | null => (n == null ? null : `var(--bp-space-${n})`);

/** Generic block container with token-based padding & surface. */
@Directive({
  selector: '[bpBox]',
  host: {
    '[style.padding]': 'pad()',
    '[style.background]': 'bg()',
    '[style.borderRadius]': 'rad()',
    '[style.border]': "border() ? '1px solid var(--bp-border)' : null",
  },
})
export class BpBox {
  readonly p = input<number | null>(null);
  readonly bgColor = input<'surface' | 'background' | 'raised' | null>(null);
  readonly radius = input<'sm' | 'md' | 'lg' | 'xl' | null>(null);
  readonly border = input(false);

  protected readonly pad = computed(() => space(this.p()));
  protected readonly rad = computed(() => (this.radius() ? `var(--bp-radius-${this.radius()})` : null));
  protected readonly bg = computed(() => {
    switch (this.bgColor()) {
      case 'surface': return 'var(--bp-surface)';
      case 'background': return 'var(--bp-background)';
      case 'raised': return 'var(--bp-surface-raised)';
      default: return null;
    }
  });
}

/** Flexbox container. */
@Directive({
  selector: '[bpFlex]',
  host: {
    '[style.display]': "'flex'",
    '[style.flexDirection]': 'direction()',
    '[style.alignItems]': 'alignCss()',
    '[style.justifyContent]': 'justifyCss()',
    '[style.gap]': 'gapCss()',
    '[style.flexWrap]': "wrap() ? 'wrap' : null",
  },
})
export class BpFlex {
  readonly direction = input<'row' | 'column' | 'row-reverse' | 'column-reverse'>('row');
  readonly align = input<Align | null>(null);
  readonly justify = input<Justify | null>(null);
  readonly gap = input<number | null>(3);
  readonly wrap = input(false);

  protected readonly alignCss = computed(() => (this.align() ? ALIGN[this.align()!] : null));
  protected readonly justifyCss = computed(() => (this.justify() ? JUSTIFY[this.justify()!] : null));
  protected readonly gapCss = computed(() => space(this.gap()));
}

/** Vertical (or horizontal) stack with consistent gap. */
@Directive({
  selector: '[bpStack]',
  host: {
    '[style.display]': "'flex'",
    '[style.flexDirection]': "row() ? 'row' : 'column'",
    '[style.alignItems]': 'alignCss()',
    '[style.gap]': 'gapCss()',
  },
})
export class BpStack {
  readonly gap = input<number | null>(3);
  readonly row = input(false);
  readonly align = input<Align | null>(null);

  protected readonly alignCss = computed(() => (this.align() ? ALIGN[this.align()!] : null));
  protected readonly gapCss = computed(() => space(this.gap()));
}

/** CSS grid. Set `cols` for a fixed count or `min` for responsive auto-fit. */
@Directive({
  selector: '[bpGrid]',
  host: {
    '[style.display]': "'grid'",
    '[style.gridTemplateColumns]': 'cols()',
    '[style.gap]': 'gapCss()',
  },
})
export class BpGrid {
  readonly columns = input<number | null>(null);
  readonly min = input<string | null>(null);
  readonly gap = input<number | null>(4);

  protected readonly cols = computed(() => {
    if (this.min()) return `repeat(auto-fit, minmax(${this.min()}, 1fr))`;
    if (this.columns()) return `repeat(${this.columns()}, minmax(0, 1fr))`;
    return null;
  });
  protected readonly gapCss = computed(() => space(this.gap()));
}

/** Centered, max-width page container. */
@Directive({
  selector: '[bpContainer]',
  host: {
    '[style.width]': "'100%'",
    '[style.marginInline]': "'auto'",
    '[style.paddingInline]': "'var(--bp-space-4)'",
    '[style.maxWidth]': 'maxWidth()',
  },
})
export class BpContainer {
  readonly size = input<'sm' | 'md' | 'lg' | 'full'>('lg');

  protected readonly maxWidth = computed(() => {
    switch (this.size()) {
      case 'sm': return '640px';
      case 'md': return '880px';
      case 'lg': return '1120px';
      default: return 'none';
    }
  });
}

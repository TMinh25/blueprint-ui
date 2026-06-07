import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Button, Badge, Card, Switch, BpInput } from '@blueprint-ui/core';

function clamp(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}
function shade(hex: string, percent: number): string {
  const m = /^#?([\da-f]{6})$/i.exec(hex.trim());
  if (!m) return hex;
  const num = parseInt(m[1], 16);
  const r = clamp(((num >> 16) & 255) * (1 + percent / 100));
  const g = clamp(((num >> 8) & 255) * (1 + percent / 100));
  const b = clamp((num & 255) * (1 + percent / 100));
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}
function rgba(hex: string, alpha: number): string {
  const m = /^#?([\da-f]{6})$/i.exec(hex.trim());
  if (!m) return hex;
  const num = parseInt(m[1], 16);
  return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
}

@Component({
  selector: 'app-theme-builder-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, Badge, Card, Switch, BpInput, FormsModule],
  template: `
    <article class="docs-page bp-prose" style="max-width:980px">
      <h1>Theme Builder</h1>
      <p class="lead">Tune the brand color and shape, preview live, then copy a ready-to-use theme.</p>

      <div class="tb">
        <div class="tb__controls">
          <label>Brand color
            <input type="color" [value]="primary()" (input)="primary.set($any($event.target).value)" />
            <code>{{ primary() }}</code>
          </label>
          <label>Corner radius — {{ radius() }}px
            <input type="range" min="0" max="20" [value]="radius()" (input)="radius.set(+$any($event.target).value)" />
          </label>
          <label>Base spacing — {{ spacing() }}px
            <input type="range" min="2" max="6" [value]="spacing()" (input)="spacing.set(+$any($event.target).value)" />
          </label>
          <bp-button size="sm" variant="outline" (click)="applyGlobally()">Apply to this site</bp-button>
          <bp-button size="sm" variant="ghost" color="secondary" (click)="reset()">Reset</bp-button>
        </div>

        <div class="tb__preview"
          [style.--bp-primary]="primary()"
          [style.--bp-primary-hover]="primaryHover()"
          [style.--bp-primary-soft]="primarySoft()"
          [style.--bp-radius-sm.px]="radius() * 0.5"
          [style.--bp-radius-md.px]="radius()"
          [style.--bp-radius-lg.px]="radius() * 1.5"
          [style.--bp-space-3.px]="spacing() * 4"
        >
          <bp-card variant="elevated">
            <div bpCardHeader>Live preview</div>
            <div class="tb__row">
              <bp-button>Primary</bp-button>
              <bp-button variant="outline">Outline</bp-button>
              <bp-badge color="primary" variant="subtle">Badge</bp-badge>
            </div>
            <div class="tb__row">
              <input bpInput placeholder="Your name" />
            </div>
            <div class="tb__row">
              <bp-switch [ngModel]="true">Enabled</bp-switch>
            </div>
          </bp-card>
        </div>
      </div>

      <h2>Export</h2>
      <pre class="code"><code>{{ exportCode() }}</code></pre>
    </article>
  `,
  styles: [
    `
      .tb { display: grid; grid-template-columns: 280px 1fr; gap: var(--bp-space-4); margin-top: var(--bp-space-4); }
      .tb__controls { display: flex; flex-direction: column; gap: var(--bp-space-3); padding: var(--bp-space-4); background: var(--bp-surface); border: 1px solid var(--bp-border); border-radius: var(--bp-radius-md); }
      .tb__controls label { display: flex; flex-direction: column; gap: 6px; font-size: var(--bp-fs-label); font-weight: var(--bp-fw-semibold); color: var(--bp-text-muted); }
      .tb__controls input[type='color'] { width: 100%; height: 36px; padding: 0; border: 1px solid var(--bp-border); border-radius: var(--bp-radius-sm); background: none; }
      .tb__preview { padding: var(--bp-space-4); background: var(--bp-surface); border: 1px solid var(--bp-border); border-radius: var(--bp-radius-md); }
      .tb__row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--bp-space-3); margin-top: var(--bp-space-3); }
      .code { margin: var(--bp-space-3) 0 0; padding: var(--bp-space-3); background: var(--bp-surface); border-radius: var(--bp-radius-md); overflow-x: auto; font-size: var(--bp-fs-code); color: var(--bp-text); }
      @media (max-width: 760px) { .tb { grid-template-columns: 1fr; } }
    `,
  ],
})
export class ThemeBuilderPage {
  private readonly document = inject(DOCUMENT);

  protected readonly primary = signal('#2563eb');
  protected readonly radius = signal(8);
  protected readonly spacing = signal(4);

  protected readonly primaryHover = computed(() => shade(this.primary(), -12));
  protected readonly primarySoft = computed(() => rgba(this.primary(), 0.12));

  protected readonly exportCode = computed(
    () => `export const blueprintTheme = {
  colors: {
    primary: '${this.primary()}',
    primaryHover: '${this.primaryHover()}',
  },
  radius: { sm: '${this.radius() * 0.5}px', md: '${this.radius()}px', lg: '${this.radius() * 1.5}px' },
  spacing: { base: '${this.spacing() * 4}px' },
};

/* Or as CSS custom properties */
:root {
  --bp-primary: ${this.primary()};
  --bp-primary-hover: ${this.primaryHover()};
  --bp-radius-md: ${this.radius()}px;
  --bp-space-3: ${this.spacing() * 4}px;
}`,
  );

  protected applyGlobally(): void {
    const s = this.document.documentElement.style;
    s.setProperty('--bp-primary', this.primary());
    s.setProperty('--bp-primary-hover', this.primaryHover());
    s.setProperty('--bp-primary-soft', this.primarySoft());
    s.setProperty('--bp-radius-md', `${this.radius()}px`);
    s.setProperty('--bp-radius-sm', `${this.radius() * 0.5}px`);
    s.setProperty('--bp-radius-lg', `${this.radius() * 1.5}px`);
  }

  protected reset(): void {
    this.primary.set('#2563eb');
    this.radius.set(8);
    this.spacing.set(4);
    const s = this.document.documentElement.style;
    ['--bp-primary', '--bp-primary-hover', '--bp-primary-soft', '--bp-radius-md', '--bp-radius-sm', '--bp-radius-lg'].forEach(
      (p) => s.removeProperty(p),
    );
  }
}

import { Component, ChangeDetectionStrategy } from '@angular/core';
import { colorTokens, spacingTokens, radiusTokens, fontSizeTokens } from '@blueprint-ui/core';

@Component({
  selector: 'app-tokens-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="docs-page bp-prose">
      <h1>Design tokens</h1>
      <p class="lead">Every value in Blueprint UI comes from a token, exposed both as CSS custom properties (<code>--bp-*</code>) and type-safe TypeScript objects.</p>

      <h2>Colors</h2>
      <div class="swatches">
        @for (c of colors; track c.name) {
          <div class="swatch">
            <span class="swatch__chip" [style.background]="c.value"></span>
            <code>{{ c.name }}</code>
            <small>{{ c.value }}</small>
          </div>
        }
      </div>

      <h2>Spacing</h2>
      <div class="scale">
        @for (s of spacing; track s.name) {
          <div class="scale__row">
            <code>{{ s.name }}</code>
            <span class="scale__bar" [style.width]="s.value"></span>
            <small>{{ s.value }}</small>
          </div>
        }
      </div>

      <h2>Radius</h2>
      <div class="swatches">
        @for (r of radius; track r.name) {
          <div class="swatch">
            <span class="swatch__chip swatch__chip--radius" [style.borderRadius]="r.value"></span>
            <code>{{ r.name }}</code>
          </div>
        }
      </div>

      <h2>Typography</h2>
      <table class="api-table">
        <thead><tr><th>Token</th><th>Size</th></tr></thead>
        <tbody>
          @for (f of fonts; track f.name) {
            <tr><td><code>{{ f.name }}</code></td><td [style.fontSize]="f.value">{{ f.value }}</td></tr>
          }
        </tbody>
      </table>
    </article>
  `,
  styles: [
    `
      .swatches { display: flex; flex-wrap: wrap; gap: var(--bp-space-3); margin-top: var(--bp-space-3); }
      .swatch { display: flex; flex-direction: column; gap: 4px; align-items: flex-start; }
      .swatch__chip { width: 72px; height: 48px; border-radius: var(--bp-radius-md); border: 1px solid var(--bp-border); }
      .swatch__chip--radius { background: var(--bp-primary); }
      .swatch small { color: var(--bp-text-muted); font-size: 0.75rem; }
      .scale { margin-top: var(--bp-space-3); display: flex; flex-direction: column; gap: var(--bp-space-2); }
      .scale__row { display: flex; align-items: center; gap: var(--bp-space-3); }
      .scale__row code { width: 28px; }
      .scale__bar { height: 14px; background: var(--bp-primary); border-radius: var(--bp-radius-sm); }
      .scale__row small { color: var(--bp-text-muted); }
    `,
  ],
})
export class TokensPage {
  protected readonly colors = Object.entries(colorTokens).map(([name, value]) => ({ name, value }));
  protected readonly spacing = Object.entries(spacingTokens).map(([name, value]) => ({ name, value }));
  protected readonly radius = Object.entries(radiusTokens).map(([name, value]) => ({ name, value }));
  protected readonly fonts = Object.entries(fontSizeTokens).map(([name, value]) => ({ name, value }));
}

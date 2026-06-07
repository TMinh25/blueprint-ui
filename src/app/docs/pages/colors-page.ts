import { Component, ChangeDetectionStrategy } from '@angular/core';

interface Swatch { name: string; varName: string; }

@Component({
  selector: 'app-colors-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="docs-page bp-prose">
      <h1>Colors</h1>
      <p class="lead">Semantic colors expressed as CSS custom properties, so they adapt across light, dark and high-contrast themes.</p>

      <h2>Brand &amp; status</h2>
      <div class="grid">
        @for (s of brand; track s.varName) {
          <div class="sw">
            <span class="sw__chip" [style.background]="'var(' + s.varName + ')'"></span>
            <code>{{ s.name }}</code>
            <small>{{ s.varName }}</small>
          </div>
        }
      </div>

      <h2>Surfaces &amp; text</h2>
      <div class="grid">
        @for (s of surfaces; track s.varName) {
          <div class="sw">
            <span class="sw__chip sw__chip--bordered" [style.background]="'var(' + s.varName + ')'"></span>
            <code>{{ s.name }}</code>
            <small>{{ s.varName }}</small>
          </div>
        }
      </div>

      <h2>Usage</h2>
      <p>Reference tokens directly in your styles rather than hard-coding hex values — this is what makes theming and dark mode automatic:</p>
      <pre class="code"><code>.my-banner &#123;
  background: var(--bp-primary-soft);
  color: var(--bp-primary);
  border: 1px solid var(--bp-border);
&#125;</code></pre>
      <p>Tip: switch the theme with the toggle in the header to see every swatch update live.</p>
    </article>
  `,
  styles: [
    `
      .grid { display: flex; flex-wrap: wrap; gap: var(--bp-space-3); margin-top: var(--bp-space-3); }
      .sw { display: flex; flex-direction: column; gap: 4px; width: 120px; }
      .sw__chip { height: 56px; border-radius: var(--bp-radius-md); }
      .sw__chip--bordered { border: 1px solid var(--bp-border); }
      .sw small { color: var(--bp-text-muted); font-size: 0.7rem; }
    `,
  ],
})
export class ColorsPage {
  protected readonly brand: Swatch[] = [
    { name: 'Primary', varName: '--bp-primary' },
    { name: 'Secondary', varName: '--bp-secondary' },
    { name: 'Success', varName: '--bp-success' },
    { name: 'Warning', varName: '--bp-warning' },
    { name: 'Danger', varName: '--bp-danger' },
  ];
  protected readonly surfaces: Swatch[] = [
    { name: 'Background', varName: '--bp-background' },
    { name: 'Surface', varName: '--bp-surface' },
    { name: 'Raised', varName: '--bp-surface-raised' },
    { name: 'Border', varName: '--bp-border' },
    { name: 'Text', varName: '--bp-text' },
    { name: 'Text muted', varName: '--bp-text-muted' },
  ];
}

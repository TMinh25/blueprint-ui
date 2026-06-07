import { Component, ChangeDetectionStrategy } from '@angular/core';

interface TypeSample { name: string; varName: string; weight: string; }

@Component({
  selector: 'app-typography-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="docs-page bp-prose">
      <h1>Typography</h1>
      <p class="lead">A single type scale drives every text style, tuned for clarity and hierarchy.</p>

      <h2>Type scale</h2>
      <div class="samples">
        @for (s of samples; track s.varName) {
          <div class="row">
            <span class="row__label"><code>{{ s.name }}</code></span>
            <span
              class="row__sample"
              [style.fontSize]="'var(' + s.varName + ')'"
              [style.fontWeight]="s.weight"
            >The quick brown fox</span>
          </div>
        }
      </div>

      <h2>Font families</h2>
      <p>Sans: <code>Inter</code> with a system fallback stack (<code>--bp-font-sans</code>). Monospace: <code>JetBrains Mono</code> (<code>--bp-font-mono</code>).</p>

      <h2>Usage</h2>
      <pre class="code"><code>.title  &#123; font-size: var(--bp-fs-h2); font-weight: var(--bp-fw-bold); &#125;
.body   &#123; font-size: var(--bp-fs-body); line-height: var(--bp-lh-normal); &#125;
.code   &#123; font-family: var(--bp-font-mono); font-size: var(--bp-fs-code); &#125;</code></pre>
    </article>
  `,
  styles: [
    `
      .samples { display: flex; flex-direction: column; gap: var(--bp-space-3); margin-top: var(--bp-space-3); }
      .row { display: grid; grid-template-columns: 140px 1fr; align-items: baseline; gap: var(--bp-space-3); border-bottom: 1px solid var(--bp-border); padding-bottom: var(--bp-space-2); }
      .row__label { color: var(--bp-text-muted); }
      .row__sample { color: var(--bp-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    `,
  ],
})
export class TypographyPage {
  protected readonly samples: TypeSample[] = [
    { name: 'Display', varName: '--bp-fs-display', weight: '700' },
    { name: 'H1', varName: '--bp-fs-h1', weight: '700' },
    { name: 'H2', varName: '--bp-fs-h2', weight: '700' },
    { name: 'H3', varName: '--bp-fs-h3', weight: '600' },
    { name: 'H4', varName: '--bp-fs-h4', weight: '600' },
    { name: 'Body Large', varName: '--bp-fs-body-lg', weight: '400' },
    { name: 'Body', varName: '--bp-fs-body', weight: '400' },
    { name: 'Caption', varName: '--bp-fs-caption', weight: '400' },
    { name: 'Label', varName: '--bp-fs-label', weight: '600' },
  ];
}

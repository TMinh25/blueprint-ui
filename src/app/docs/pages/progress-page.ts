import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Progress } from '@blueprint-ui/core';

@Component({
  selector: 'app-progress-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Progress],
  template: `
    <article class="docs-page bp-prose">
      <h1>Progress</h1>
      <p class="lead">Determinate or indeterminate progress bars.</p>

      <h2>Determinate</h2>
      <div class="demo demo--col">
        <bp-progress [value]="25" />
        <bp-progress [value]="60" color="success" />
        <bp-progress [value]="90" color="warning" />
      </div>

      <h2>Indeterminate</h2>
      <div class="demo demo--col">
        <bp-progress indeterminate />
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>value</code></td><td><code class="t">number</code></td><td><code>0</code></td><td>Percentage 0–100 (clamped).</td></tr>
          <tr><td><code>color</code></td><td><code class="t">'primary' | 'success' | 'warning' | 'danger'</code></td><td><code>'primary'</code></td><td>Bar color.</td></tr>
          <tr><td><code>indeterminate</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Animated unknown progress.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Uses <code>role="progressbar"</code> with <code>aria-valuenow/min/max</code> for determinate bars.</p>
    </article>
  `,
})
export class ProgressPage {}

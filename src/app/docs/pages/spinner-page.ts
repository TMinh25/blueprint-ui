import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Spinner } from '@blueprint-ui/core';

@Component({
  selector: 'app-spinner-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Spinner],
  template: `
    <article class="docs-page bp-prose">
      <h1>Spinner</h1>
      <p class="lead">An indeterminate loading indicator.</p>

      <h2>Sizes</h2>
      <div class="demo">
        <bp-spinner size="sm" />
        <bp-spinner size="md" />
        <bp-spinner size="lg" />
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>size</code></td><td><code class="t">'sm' | 'md' | 'lg'</code></td><td><code>'md'</code></td><td>Spinner diameter.</td></tr>
          <tr><td><code>label</code></td><td><code class="t">string</code></td><td><code>'Loading'</code></td><td>Accessible label.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Uses <code>role="status"</code> with an <code>aria-label</code> so screen readers announce loading. Respects <code>prefers-reduced-motion</code>.</p>
    </article>
  `,
})
export class SpinnerPage {}

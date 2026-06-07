import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Badge } from '@blueprint-ui/core';

@Component({
  selector: 'app-badge-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Badge],
  template: `
    <article class="docs-page bp-prose">
      <h1>Badge</h1>
      <p class="lead">Compact labels for status, counts and metadata.</p>

      <h2>Colors</h2>
      <div class="demo">
        <bp-badge color="primary">Primary</bp-badge>
        <bp-badge color="secondary">Secondary</bp-badge>
        <bp-badge color="success">Success</bp-badge>
        <bp-badge color="warning">Warning</bp-badge>
        <bp-badge color="danger">Danger</bp-badge>
      </div>

      <h2>Variants</h2>
      <div class="demo">
        <bp-badge variant="subtle">Subtle</bp-badge>
        <bp-badge variant="solid">Solid</bp-badge>
        <bp-badge variant="outline">Outline</bp-badge>
        <bp-badge color="success" pill>Pill</bp-badge>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>color</code></td><td><code class="t">'primary' | 'secondary' | 'success' | 'warning' | 'danger'</code></td><td><code>'primary'</code></td><td>Semantic color.</td></tr>
          <tr><td><code>variant</code></td><td><code class="t">'solid' | 'subtle' | 'outline'</code></td><td><code>'subtle'</code></td><td>Visual style.</td></tr>
          <tr><td><code>pill</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Fully rounded.</td></tr>
        </tbody>
      </table>
    </article>
  `,
})
export class BadgePage {}

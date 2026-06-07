import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Breadcrumb, BreadcrumbItem } from '@blueprint-ui/core';

@Component({
  selector: 'app-breadcrumb-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumb, BreadcrumbItem],
  template: `
    <article class="docs-page bp-prose">
      <h1>Breadcrumb</h1>
      <p class="lead">Shows the user's location within a hierarchy.</p>

      <h2>Basic</h2>
      <div class="demo">
        <bp-breadcrumb>
          <bp-breadcrumb-item><a href="#">Home</a></bp-breadcrumb-item>
          <bp-breadcrumb-item><a href="#">Components</a></bp-breadcrumb-item>
          <bp-breadcrumb-item current>Breadcrumb</bp-breadcrumb-item>
        </bp-breadcrumb>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Component</th><th>Input</th><th>Type</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>bp-breadcrumb-item</code></td><td><code>current</code></td><td><code class="t">boolean</code></td><td>Marks the current page (<code>aria-current</code>).</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Wrapped in <code>&lt;nav aria-label="Breadcrumb"&gt;</code> with an ordered list; the current item sets <code>aria-current="page"</code>.</p>
    </article>
  `,
})
export class BreadcrumbPage {}

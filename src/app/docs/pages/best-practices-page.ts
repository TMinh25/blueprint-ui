import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-best-practices-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="docs-page bp-prose">
      <h1>Best Practices</h1>
      <p class="lead">Get the most out of Blueprint UI and keep your app consistent and fast.</p>

      <h2>Use tokens, not hard-coded values</h2>
      <p>Always reference <code>--bp-*</code> custom properties in your styles. This keeps theming and dark mode automatic and your design language consistent.</p>

      <h2>Import only what you use</h2>
      <p>Components are standalone — add them to each component's <code>imports</code> array. This keeps bundles lean thanks to tree-shaking.</p>

      <h2>Prefer signals &amp; OnPush</h2>
      <p>Blueprint components use <code>ChangeDetectionStrategy.OnPush</code> and signal inputs. Mirror this in your own components for the best performance.</p>

      <h2>Let native semantics work</h2>
      <p>Use the directive-based controls (<code>bpInput</code>, <code>bpSelect</code>, <code>bpTable</code>) on native elements rather than re-implementing them, so accessibility and forms keep working for free.</p>

      <h2>Compose with layout primitives</h2>
      <p>Reach for <code>bpStack</code>, <code>bpFlex</code> and <code>bpGrid</code> with token-based <code>gap</code> values instead of ad-hoc margins for consistent spacing.</p>
    </article>
  `,
})
export class BestPracticesPage {}

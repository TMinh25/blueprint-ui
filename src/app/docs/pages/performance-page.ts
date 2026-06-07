import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-performance-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="docs-page bp-prose">
      <h1>Performance</h1>
      <p class="lead">Blueprint UI is built to stay fast at scale.</p>

      <h2>Tree-shakeable</h2>
      <p>The library is published as an ES module with <code>sideEffects: false</code>. Standalone components mean only what you import ships to the browser.</p>

      <h2>OnPush + Signals</h2>
      <p>Every component uses <code>OnPush</code> change detection and signal-based inputs, minimising re-renders.</p>

      <h2>Lazy loading &amp; SSR</h2>
      <p>This documentation site lazy-loads every route and is server-side rendered with static prerendering, keeping the initial JavaScript payload small (~95 kB transfer).</p>

      <h2>Recommendations</h2>
      <ul>
        <li>Lazy-load feature routes with <code>loadComponent</code>.</li>
        <li>Keep component styles scoped and token-driven to avoid global CSS bloat.</li>
        <li>Use <code>&#64;defer</code> blocks for heavy, below-the-fold UI.</li>
        <li>Set performance budgets in <code>angular.json</code> and watch them in CI.</li>
      </ul>
    </article>
  `,
})
export class PerformancePage {}

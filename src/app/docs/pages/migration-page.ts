import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-migration-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="docs-page bp-prose">
      <h1>Migration</h1>
      <p class="lead">Moving to Blueprint UI from another component library.</p>

      <h2>From Angular Material</h2>
      <ul>
        <li>Replace <code>&lt;button mat-button&gt;</code> with <code>&lt;bp-button&gt;</code>.</li>
        <li>Swap <code>matInput</code> for the <code>bpInput</code> directive on native inputs.</li>
        <li>Material theming (SCSS <code>mat.define-theme</code>) becomes CSS custom properties (<code>--bp-*</code>) — see <a href="/docs/theming/custom-themes">Custom Themes</a>.</li>
        <li>Overlays (<code>MatDialog</code>) map to <code>bp-dialog</code> / <code>bp-drawer</code> with two-way <code>[(open)]</code>.</li>
      </ul>

      <h2>From a CSS framework</h2>
      <p>If you came from utility CSS, keep your layout utilities or adopt the layout primitives (<code>bpFlex</code>, <code>bpStack</code>, <code>bpGrid</code>). Replace bespoke component CSS with Blueprint components to gain accessibility and theming.</p>

      <h2>Incremental adoption</h2>
      <p>Because every component is standalone, you can adopt Blueprint UI one screen at a time — import a single component without restructuring your app.</p>

      <h2>Versioning</h2>
      <p>Blueprint UI follows semantic versioning. Breaking changes are documented in release notes with codemod guidance where applicable.</p>
    </article>
  `,
})
export class MigrationPage {}

import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-angular-integration-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="docs-page bp-prose">
      <h1>Angular Integration</h1>
      <p class="lead">How Blueprint UI fits into modern Angular apps.</p>

      <h2>Standalone &amp; Signals</h2>
      <p>Every component is a standalone component or directive built on Angular Signals. There is no NgModule to import — just add the component to a host component's <code>imports</code> array.</p>

      <h2>Reactive &amp; template-driven forms</h2>
      <p>Form controls integrate through <code>ControlValueAccessor</code>, so they work with both <code>ngModel</code> and reactive forms:</p>
      <pre class="code"><code>&lt;bp-checkbox [(ngModel)]="agree"&gt;I agree&lt;/bp-checkbox&gt;

&lt;form [formGroup]="form"&gt;
  &lt;bp-radio-group formControlName="plan"&gt;
    &lt;bp-radio value="free"&gt;Free&lt;/bp-radio&gt;
    &lt;bp-radio value="pro"&gt;Pro&lt;/bp-radio&gt;
  &lt;/bp-radio-group&gt;
&lt;/form&gt;</code></pre>

      <h2>Server-side rendering (SSR)</h2>
      <p>Blueprint UI is SSR-safe. The theme engine never touches <code>window</code> on the server and applies <code>data-bp-theme</code> during hydration without a flash. Overlay components (Dialog, Drawer, etc.) only attach in the browser.</p>

      <h2>Tree-shaking</h2>
      <p>Because components are standalone, only what you import ends up in your bundle. The library ships as a tree-shakeable ES module with <code>sideEffects: false</code>.</p>

      <h2>Accessibility</h2>
      <p>All interactive components ship keyboard support, focus management and ARIA out of the box, built on the Angular CDK where appropriate.</p>
    </article>
  `,
})
export class AngularIntegrationPage {}

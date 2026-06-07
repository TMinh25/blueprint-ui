import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Checkbox } from '@blueprint-ui/core';

@Component({
  selector: 'app-checkbox-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Checkbox, FormsModule],
  template: `
    <article class="docs-page bp-prose">
      <h1>Checkbox</h1>
      <p class="lead">A binary control with full forms integration via ControlValueAccessor.</p>

      <h2>Basic</h2>
      <div class="demo demo--col">
        <bp-checkbox [(ngModel)]="agree">I agree to the terms</bp-checkbox>
        <p>Value: <code>{{ agree() }}</code></p>
      </div>

      <h2>States</h2>
      <div class="demo demo--col">
        <bp-checkbox [ngModel]="true">Checked</bp-checkbox>
        <bp-checkbox>Unchecked</bp-checkbox>
        <bp-checkbox disabled>Disabled</bp-checkbox>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>disabled</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Disables the control.</td></tr>
          <tr><td><code>checkedChange</code></td><td><code class="t">EventEmitter&lt;boolean&gt;</code></td><td>—</td><td>Emits on toggle.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Wraps a native checkbox in a <code>&lt;label&gt;</code>; toggles with <kbd>Space</kbd> and exposes <code>aria-checked</code>.</p>
    </article>
  `,
})
export class CheckboxPage {
  protected readonly agree = signal(false);
}

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Switch } from '@blueprint-ui/core';

@Component({
  selector: 'app-switch-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Switch, FormsModule],
  template: `
    <article class="docs-page bp-prose">
      <h1>Switch</h1>
      <p class="lead">An on/off toggle with <code>role="switch"</code>, ideal for instant settings.</p>

      <h2>Basic</h2>
      <div class="demo demo--col">
        <bp-switch [(ngModel)]="on">Enable notifications</bp-switch>
        <p>State: <code>{{ on() ? 'on' : 'off' }}</code></p>
      </div>

      <h2>States</h2>
      <div class="demo demo--col">
        <bp-switch [ngModel]="true">On</bp-switch>
        <bp-switch>Off</bp-switch>
        <bp-switch disabled>Disabled</bp-switch>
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
      <p>Rendered as a <code>button[role=switch]</code> with <code>aria-checked</code>; togglable by keyboard.</p>
    </article>
  `,
})
export class SwitchPage {
  protected readonly on = signal(false);
}

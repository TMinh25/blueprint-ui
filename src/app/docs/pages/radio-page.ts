import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RadioGroup, Radio } from '@blueprint-ui/core';

@Component({
  selector: 'app-radio-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RadioGroup, Radio, FormsModule],
  template: `
    <article class="docs-page bp-prose">
      <h1>Radio</h1>
      <p class="lead">A single choice from a set. The group owns the value and integrates with forms.</p>

      <h2>Basic</h2>
      <div class="demo demo--col">
        <bp-radio-group [(ngModel)]="plan">
          <bp-radio value="free">Free</bp-radio>
          <bp-radio value="pro">Pro</bp-radio>
          <bp-radio value="enterprise">Enterprise</bp-radio>
        </bp-radio-group>
        <p>Selected: <code>{{ plan() }}</code></p>
      </div>

      <h2>Disabled</h2>
      <div class="demo demo--col">
        <bp-radio-group [ngModel]="'a'" [disabled]="true">
          <bp-radio value="a">Option A</bp-radio>
          <bp-radio value="b">Option B</bp-radio>
        </bp-radio-group>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Component</th><th>Input</th><th>Type</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>bp-radio-group</code></td><td><code>disabled</code></td><td><code class="t">boolean</code></td><td>Disables every option.</td></tr>
          <tr><td><code>bp-radio</code></td><td><code>value</code></td><td><code class="t">unknown</code></td><td>The option value (required).</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Container uses <code>role="radiogroup"</code>; each option is a native radio sharing a group name.</p>
    </article>
  `,
})
export class RadioPage {
  protected readonly plan = signal('free');
}

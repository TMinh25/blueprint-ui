import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BpSelect } from '@blueprint-ui/core';

@Component({
  selector: 'app-select-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BpSelect, FormsModule],
  template: `
    <article class="docs-page bp-prose">
      <h1>Select</h1>
      <p class="lead">A styled native <code>&lt;select&gt;</code> — accessible and forms-ready with no custom value accessor.</p>

      <h2>Basic</h2>
      <div class="demo demo--col">
        <select bpSelect [(ngModel)]="country" style="max-width:280px">
          <option value="vn">Vietnam</option>
          <option value="us">United States</option>
          <option value="jp">Japan</option>
        </select>
        <p>Selected: <code>{{ country() }}</code></p>
      </div>

      <h2>Sizes &amp; states</h2>
      <div class="demo demo--col">
        <select bpSelect bpSize="sm" style="max-width:280px"><option>Small</option></select>
        <select bpSelect bpSize="lg" style="max-width:280px"><option>Large</option></select>
        <select bpSelect [invalid]="true" style="max-width:280px"><option>Invalid</option></select>
        <select bpSelect disabled style="max-width:280px"><option>Disabled</option></select>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>bpSize</code></td><td><code class="t">'sm' | 'md' | 'lg'</code></td><td><code>'md'</code></td><td>Control height.</td></tr>
          <tr><td><code>invalid</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Error style + <code>aria-invalid</code>.</td></tr>
        </tbody>
      </table>
    </article>
  `,
})
export class SelectPage {
  protected readonly country = signal('vn');
}

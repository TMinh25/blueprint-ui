import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BpInput } from '@blueprint-ui/core';

@Component({
  selector: 'app-input-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BpInput],
  template: `
    <article class="docs-page bp-prose">
      <h1>Input</h1>
      <p class="lead">A directive applied to native form controls, so it works with reactive and template-driven forms with no custom value accessor.</p>

      <h2>Sizes</h2>
      <div class="demo demo--col">
        <input bpInput bpSize="sm" placeholder="Small" />
        <input bpInput bpSize="md" placeholder="Medium (default)" />
        <input bpInput bpSize="lg" placeholder="Large" />
      </div>

      <h2>States</h2>
      <div class="demo demo--col">
        <input bpInput placeholder="Default" />
        <input bpInput [invalid]="true" value="Invalid value" aria-label="Invalid" />
        <input bpInput disabled placeholder="Disabled" />
      </div>

      <h2>Textarea</h2>
      <div class="demo demo--col">
        <textarea bpInput placeholder="Your message…"></textarea>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>bpSize</code></td><td><code class="t">'sm' | 'md' | 'lg'</code></td><td><code>'md'</code></td><td>Control height.</td></tr>
          <tr><td><code>invalid</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Applies the error style and <code>aria-invalid</code>.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Uses native inputs — pair with a <code>&lt;label&gt;</code>. <code>invalid</code> sets <code>aria-invalid="true"</code> for assistive tech.</p>
    </article>
  `,
})
export class InputPage {}

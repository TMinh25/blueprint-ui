import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { Alert, Button } from '@blueprint-ui/core';

@Component({
  selector: 'app-alert-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Alert, Button],
  template: `
    <article class="docs-page bp-prose">
      <h1>Alert</h1>
      <p class="lead">Contextual feedback messages for the four semantic statuses.</p>

      <h2>Statuses</h2>
      <div class="demo demo--col">
        <bp-alert status="info" title="Heads up">A new version is available.</bp-alert>
        <bp-alert status="success" title="Saved">Your changes are live.</bp-alert>
        <bp-alert status="warning" title="Careful">Your trial ends in 3 days.</bp-alert>
        <bp-alert status="danger" title="Error">Something went wrong.</bp-alert>
      </div>

      <h2>Dismissible</h2>
      <div class="demo demo--col">
        @if (show()) {
          <bp-alert status="info" title="Dismiss me" [dismissible]="true" (dismissed)="show.set(false)">
            Click the close button to remove this alert.
          </bp-alert>
        } @else {
          <bp-button size="sm" variant="outline" (click)="show.set(true)">Reset</bp-button>
        }
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>status</code></td><td><code class="t">'info' | 'success' | 'warning' | 'danger'</code></td><td><code>'info'</code></td><td>Semantic style + icon.</td></tr>
          <tr><td><code>title</code></td><td><code class="t">string</code></td><td><code>''</code></td><td>Optional bold heading.</td></tr>
          <tr><td><code>dismissible</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Shows a close button.</td></tr>
          <tr><td><code>dismissed</code></td><td><code class="t">EventEmitter&lt;void&gt;</code></td><td>—</td><td>Emits on close.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Uses <code>role="alert"</code> for warning/danger and <code>role="status"</code> otherwise, so urgency maps to the right live-region politeness.</p>
    </article>
  `,
})
export class AlertPage {
  protected readonly show = signal(true);
}

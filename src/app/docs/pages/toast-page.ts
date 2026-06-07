import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { ToastService, Button } from '@blueprint-ui/core';

@Component({
  selector: 'app-toast-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button],
  template: `
    <article class="docs-page bp-prose">
      <h1>Toast</h1>
      <p class="lead">Transient notifications fired imperatively from a service, rendered in a CDK overlay.</p>

      <h2>Try it</h2>
      <div class="demo">
        <bp-button (click)="toast.success('Changes saved', { title: 'Success' })">Success</bp-button>
        <bp-button color="secondary" (click)="toast.show('Just so you know…', { title: 'Info' })">Info</bp-button>
        <bp-button color="warning" (click)="toast.warning('Trial ending soon')">Warning</bp-button>
        <bp-button color="danger" (click)="toast.error('Failed to save')">Error</bp-button>
      </div>

      <h2>Usage</h2>
      <pre class="code"><code>const toast = inject(ToastService);
toast.success('Saved!', {{ '{' }} title: 'Done', duration: 4000 {{ '}' }});</code></pre>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Method</th><th>Signature</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>show</code></td><td><code class="t">(msg, opts?) =&gt; number</code></td><td>Generic toast; returns its id.</td></tr>
          <tr><td><code>success / warning / error</code></td><td><code class="t">(msg, opts?) =&gt; number</code></td><td>Status shortcuts.</td></tr>
          <tr><td><code>dismiss</code></td><td><code class="t">(id) =&gt; void</code></td><td>Remove a toast early.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>The stack is an <code>aria-live="polite"</code> region, so new toasts are announced without stealing focus.</p>
    </article>
  `,
  styles: [`.code{margin:0;padding:var(--bp-space-3);background:var(--bp-surface);border-radius:var(--bp-radius-md);overflow-x:auto;font-size:var(--bp-fs-code);}`],
})
export class ToastPage {
  protected readonly toast = inject(ToastService);
}

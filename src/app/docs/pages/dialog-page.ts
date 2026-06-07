import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { Dialog, Button } from '@blueprint-ui/core';

@Component({
  selector: 'app-dialog-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Dialog, Button],
  template: `
    <article class="docs-page bp-prose">
      <h1>Dialog</h1>
      <p class="lead">An accessible modal built on the CDK Overlay with focus trapping.</p>

      <h2>Basic</h2>
      <div class="demo">
        <bp-button (click)="open.set(true)">Open dialog</bp-button>
        <bp-dialog [(open)]="open" title="Delete project">
          This action cannot be undone. This will permanently delete the project and all of its data.
          <div bpDialogFooter>
            <bp-button variant="ghost" color="secondary" (click)="open.set(false)">Cancel</bp-button>
            <bp-button color="danger" (click)="open.set(false)">Delete</bp-button>
          </div>
        </bp-dialog>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>open</code></td><td><code class="t">model&lt;boolean&gt;</code></td><td><code>false</code></td><td>Two-way open state.</td></tr>
          <tr><td><code>title</code></td><td><code class="t">string</code></td><td><code>''</code></td><td>Header title.</td></tr>
          <tr><td><code>size</code></td><td><code class="t">'sm' | 'md' | 'lg'</code></td><td><code>'md'</code></td><td>Max width.</td></tr>
          <tr><td><code>closed</code></td><td><code class="t">EventEmitter&lt;void&gt;</code></td><td>—</td><td>Emits when dismissed.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Uses <code>role="dialog"</code> + <code>aria-modal</code>, traps focus while open, and closes on <kbd>Esc</kbd> or backdrop click.</p>
    </article>
  `,
})
export class DialogPage {
  protected readonly open = signal(false);
}

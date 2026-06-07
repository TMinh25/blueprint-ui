import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { Drawer, Button } from '@blueprint-ui/core';

@Component({
  selector: 'app-drawer-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Drawer, Button],
  template: `
    <article class="docs-page bp-prose">
      <h1>Drawer</h1>
      <p class="lead">A panel that slides in from any screen edge — great for navigation and settings.</p>

      <h2>Sides</h2>
      <div class="demo">
        <bp-button variant="outline" (click)="openRight.set(true)">Right</bp-button>
        <bp-button variant="outline" (click)="openLeft.set(true)">Left</bp-button>
      </div>

      <bp-drawer [(open)]="openRight" side="right" title="Settings">
        Drawer content slides in from the right. Press Esc or click the backdrop to close.
      </bp-drawer>
      <bp-drawer [(open)]="openLeft" side="left" title="Navigation">
        A left-hand navigation drawer.
      </bp-drawer>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>open</code></td><td><code class="t">model&lt;boolean&gt;</code></td><td><code>false</code></td><td>Two-way open state.</td></tr>
          <tr><td><code>side</code></td><td><code class="t">'left' | 'right' | 'top' | 'bottom'</code></td><td><code>'right'</code></td><td>Edge to slide from.</td></tr>
          <tr><td><code>title</code></td><td><code class="t">string</code></td><td><code>''</code></td><td>Header title.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Uses <code>role="dialog"</code> + <code>aria-modal</code>, traps focus, and closes on Esc / backdrop click.</p>
    </article>
  `,
})
export class DrawerPage {
  protected readonly openRight = signal(false);
  protected readonly openLeft = signal(false);
}

import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Popover, PopoverTrigger, Button } from '@blueprint-ui/core';

@Component({
  selector: 'app-popover-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Popover, PopoverTrigger, Button],
  template: `
    <article class="docs-page bp-prose">
      <h1>Popover</h1>
      <p class="lead">A click-triggered floating panel for rich, non-modal content.</p>

      <h2>Basic</h2>
      <div class="demo">
        <bp-button [bpPopoverTriggerFor]="pop" variant="outline">Open popover</bp-button>
        <bp-popover #pop>
          <strong>Keyboard shortcuts</strong>
          <p style="margin:8px 0 0">Press <kbd>?</kbd> anytime to see all shortcuts.</p>
        </bp-popover>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Selector</th><th>Type</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>[bpPopoverTriggerFor]</code></td><td><code class="t">Popover</code></td><td>Toggles the popover on click.</td></tr>
          <tr><td><code>popoverPosition</code></td><td><code class="t">'top' | 'bottom' | 'left' | 'right'</code></td><td>Preferred placement (default <code>bottom</code>).</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Trigger exposes <code>aria-haspopup="dialog"</code>; the surface is a <code>role="dialog"</code> that closes on Escape or outside click.</p>
    </article>
  `,
})
export class PopoverPage {}

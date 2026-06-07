import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Menu, MenuItem, MenuTrigger, Button } from '@blueprint-ui/core';

@Component({
  selector: 'app-menu-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Menu, MenuItem, MenuTrigger, Button],
  template: `
    <article class="docs-page bp-prose">
      <h1>Menu</h1>
      <p class="lead">A dropdown of actions, anchored to a trigger via the CDK Overlay.</p>

      <h2>Basic</h2>
      <div class="demo">
        <bp-button [bpMenuTriggerFor]="menu">Actions ▾</bp-button>
        <bp-menu #menu>
          <button bpMenuItem>Edit</button>
          <button bpMenuItem>Duplicate</button>
          <button bpMenuItem>Archive</button>
          <button bpMenuItem>Delete</button>
        </bp-menu>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Selector</th><th>Type</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>[bpMenuTriggerFor]</code></td><td><code class="t">Menu</code></td><td>Opens the referenced menu on click.</td></tr>
          <tr><td><code>bp-menu</code></td><td>—</td><td>The menu surface.</td></tr>
          <tr><td><code>[bpMenuItem]</code></td><td>—</td><td>Styles a button as a menu item.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Trigger exposes <code>aria-haspopup</code> / <code>aria-expanded</code>; the surface uses <code>role="menu"</code> with <code>role="menuitem"</code> children. Closes on Escape, outside click, or item activation.</p>
    </article>
  `,
})
export class MenuPage {}

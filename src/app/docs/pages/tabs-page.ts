import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Tabs, Tab } from '@blueprint-ui/core';

@Component({
  selector: 'app-tabs-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Tabs, Tab],
  template: `
    <article class="docs-page bp-prose">
      <h1>Tabs</h1>
      <p class="lead">Switch between related views. Arrow keys, Home and End move between tabs.</p>

      <h2>Basic</h2>
      <div class="demo demo--col">
        <bp-tabs style="width:100%">
          <bp-tab label="Overview">Blueprint UI is an Angular-first design system.</bp-tab>
          <bp-tab label="Installation">Run <code>npm install &#64;blueprint-ui/core</code>.</bp-tab>
          <bp-tab label="Usage">Import the standalone components you need.</bp-tab>
        </bp-tabs>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Component</th><th>Input</th><th>Type</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>bp-tab</code></td><td><code>label</code></td><td><code class="t">string</code></td><td>Tab trigger text.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Implements the WAI-ARIA tabs pattern: <code>role="tablist/tab/tabpanel"</code>, roving <code>tabindex</code> and arrow-key navigation.</p>
    </article>
  `,
})
export class TabsPage {}

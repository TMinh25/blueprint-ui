import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Card, Button } from '@blueprint-ui/core';

@Component({
  selector: 'app-card-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Card, Button],
  template: `
    <article class="docs-page bp-prose">
      <h1>Card</h1>
      <p class="lead">A flexible surface container with optional header and footer slots.</p>

      <h2>Variants</h2>
      <div class="demo">
        <bp-card variant="elevated" style="flex:1;min-width:200px"><div bpCardHeader>Elevated</div>Shadowed surface.</bp-card>
        <bp-card variant="outline" style="flex:1;min-width:200px"><div bpCardHeader>Outline</div>Bordered surface.</bp-card>
        <bp-card variant="filled" style="flex:1;min-width:200px"><div bpCardHeader>Filled</div>Subtle background.</bp-card>
      </div>

      <h2>With footer</h2>
      <div class="demo">
        <bp-card variant="elevated" style="max-width:320px">
          <div bpCardHeader>Upgrade plan</div>
          Unlock advanced components and themes.
          <div bpCardFooter><bp-button size="sm">Upgrade</bp-button></div>
        </bp-card>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>variant</code></td><td><code class="t">'elevated' | 'outline' | 'filled'</code></td><td><code>'elevated'</code></td><td>Surface style.</td></tr>
          <tr><td><code>interactive</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Adds hover lift for clickable cards.</td></tr>
        </tbody>
      </table>
      <p>Project header/footer with the <code>bpCardHeader</code> and <code>bpCardFooter</code> attributes.</p>
    </article>
  `,
})
export class CardPage {}

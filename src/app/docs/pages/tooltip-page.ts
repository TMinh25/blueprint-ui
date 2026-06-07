import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BpTooltip, Button } from '@blueprint-ui/core';

@Component({
  selector: 'app-tooltip-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BpTooltip, Button],
  template: `
    <article class="docs-page bp-prose">
      <h1>Tooltip</h1>
      <p class="lead">A CDK-positioned hint shown on hover or focus.</p>

      <h2>Positions</h2>
      <div class="demo">
        <bp-button bpTooltip="Tooltip on top" tooltipPosition="top" variant="outline">Top</bp-button>
        <bp-button bpTooltip="Tooltip on bottom" tooltipPosition="bottom" variant="outline">Bottom</bp-button>
        <bp-button bpTooltip="Tooltip on left" tooltipPosition="left" variant="outline">Left</bp-button>
        <bp-button bpTooltip="Tooltip on right" tooltipPosition="right" variant="outline">Right</bp-button>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>bpTooltip</code></td><td><code class="t">string</code></td><td>—</td><td>The tooltip text (required).</td></tr>
          <tr><td><code>tooltipPosition</code></td><td><code class="t">'top' | 'bottom' | 'left' | 'right'</code></td><td><code>'top'</code></td><td>Preferred placement; flips if space is tight.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>The overlay carries <code>role="tooltip"</code> and appears on keyboard <code>focus</code>, not only hover.</p>
    </article>
  `,
})
export class TooltipPage {}

import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BpFlex, BpStack, BpGrid, BpBox, Card } from '@blueprint-ui/core';

@Component({
  selector: 'app-layout-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BpFlex, BpStack, BpGrid, BpBox, Card],
  template: `
    <article class="docs-page bp-prose">
      <h1>Layout primitives</h1>
      <p class="lead">Lightweight directives — <code>bpBox</code>, <code>bpFlex</code>, <code>bpStack</code>, <code>bpGrid</code>, <code>bpContainer</code> — for token-based layout.</p>

      <h2>Flex</h2>
      <div class="demo">
        <div bpFlex justify="between" align="center" [gap]="3" style="width:100%">
          <div bpBox bgColor="surface" [p]="3" radius="md" [border]="true">Left</div>
          <div bpBox bgColor="surface" [p]="3" radius="md" [border]="true">Center</div>
          <div bpBox bgColor="surface" [p]="3" radius="md" [border]="true">Right</div>
        </div>
      </div>

      <h2>Stack</h2>
      <div class="demo">
        <div bpStack [gap]="2" style="width:100%">
          <div bpBox bgColor="surface" [p]="3" radius="md" [border]="true">Item 1</div>
          <div bpBox bgColor="surface" [p]="3" radius="md" [border]="true">Item 2</div>
          <div bpBox bgColor="surface" [p]="3" radius="md" [border]="true">Item 3</div>
        </div>
      </div>

      <h2>Grid</h2>
      <div class="demo">
        <div bpGrid min="160px" [gap]="3" style="width:100%">
          @for (n of [1,2,3,4]; track n) {
            <bp-card variant="outline">Cell {{ n }}</bp-card>
          }
        </div>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Directive</th><th>Key inputs</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>bpBox</code></td><td><code>p, bgColor, radius, border</code></td><td>Block with token padding/surface.</td></tr>
          <tr><td><code>bpFlex</code></td><td><code>direction, align, justify, gap, wrap</code></td><td>Flex container.</td></tr>
          <tr><td><code>bpStack</code></td><td><code>gap, row, align</code></td><td>Evenly-spaced stack.</td></tr>
          <tr><td><code>bpGrid</code></td><td><code>columns, min, gap</code></td><td>CSS grid (fixed or auto-fit).</td></tr>
          <tr><td><code>bpContainer</code></td><td><code>size</code></td><td>Centered max-width wrapper.</td></tr>
        </tbody>
      </table>
    </article>
  `,
})
export class LayoutPage {}

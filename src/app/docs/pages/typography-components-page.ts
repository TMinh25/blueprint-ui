import { Component, ChangeDetectionStrategy } from '@angular/core';
import {
  BpText,
  BpHeading,
  BpLink,
  BpLinkOverlay,
  BpCode,
  BpKbd,
  BpEm,
  BpMark,
  BpHighlight,
  BpBlockquote,
  BpList,
  BpListItem,
  BpProse,
  Card,
} from '@blueprint-ui/core';

@Component({
  selector: 'app-typography-components-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    BpText,
    BpHeading,
    BpLink,
    BpLinkOverlay,
    BpCode,
    BpKbd,
    BpEm,
    BpMark,
    BpHighlight,
    BpBlockquote,
    BpList,
    BpListItem,
    BpProse,
    Card,
  ],
  template: `
    <article class="docs-page bp-prose">
      <h1>Typography</h1>
      <p class="lead">
        Composable text primitives — <code>bp-text</code>, <code>bp-heading</code>,
        <code>bpLink</code>, inline marks, lists and prose — all driven by design tokens.
      </p>

      <h2>Text</h2>
      <div class="demo demo--col">
        <bp-text size="xl" weight="bold">Extra large bold</bp-text>
        <bp-text size="lg" weight="semibold">Large semibold</bp-text>
        <bp-text size="md">Body text (default)</bp-text>
        <bp-text size="sm" color="muted">Small muted caption</bp-text>
        <bp-text size="xs" color="primary">Extra small primary label</bp-text>
        <bp-text truncate style="max-width: 220px">
          This very long line is truncated with an ellipsis when it overflows.
        </bp-text>
      </div>

      <h2>Heading</h2>
      <div class="demo demo--col">
        <bp-heading [level]="1" size="display">Display heading</bp-heading>
        <bp-heading [level]="1">Heading level 1</bp-heading>
        <bp-heading [level]="2">Heading level 2</bp-heading>
        <bp-heading [level]="3">Heading level 3</bp-heading>
      </div>

      <h2>Link</h2>
      <div class="demo">
        <a bpLink href="#link" variant="hover">Hover underline</a>
        <a bpLink href="#link" variant="underline">Always underline</a>
        <a bpLink href="#link" variant="plain">Plain</a>
        <a bpLink href="#link" color="inherit">Inherit color</a>
      </div>

      <h3>Link overlay</h3>
      <p>Make an entire card clickable by stretching one anchor over it.</p>
      <div class="demo">
        <bp-card variant="outline" style="position: relative; max-width: 320px">
          <bp-heading [level]="3" size="h4">Blueprint UI v0.1</bp-heading>
          <bp-text color="muted" size="sm">27 components, theming and docs.</bp-text>
          <a bpLinkOverlay href="#read">Read the announcement</a>
        </bp-card>
      </div>

      <h2>Inline</h2>
      <div class="demo demo--col">
        <bp-text>
          Install with <bp-code>npm i &#64;blueprint-ui/core</bp-code> then press
          <bp-kbd>⌘</bp-kbd> <bp-kbd>K</bp-kbd> to search.
        </bp-text>
        <bp-text>
          Use <bp-em>emphasis</bp-em> and <bp-mark>highlighted</bp-mark> spans inline.
        </bp-text>
      </div>

      <h2>Highlight</h2>
      <p>Highlights every match of a query inside a string.</p>
      <div class="demo">
        <bp-text>
          <bp-highlight text="Build Angular apps with confidence" query="angular" />
        </bp-text>
      </div>

      <h2>Blockquote</h2>
      <div class="demo demo--col">
        <bp-blockquote>
          Design is not just what it looks like and feels like. Design is how it works.
        </bp-blockquote>
      </div>

      <h2>List</h2>
      <div class="demo demo--col">
        <bp-list>
          <bp-list-item>Unordered item one</bp-list-item>
          <bp-list-item>Unordered item two</bp-list-item>
        </bp-list>
        <bp-list ordered>
          <bp-list-item>Ordered item one</bp-list-item>
          <bp-list-item>Ordered item two</bp-list-item>
        </bp-list>
        <bp-list [marker]="false">
          <bp-list-item>No marker one</bp-list-item>
          <bp-list-item>No marker two</bp-list-item>
        </bp-list>
      </div>

      <h2>Prose</h2>
      <p>Wrap long-form HTML to apply reading-optimised typography.</p>
      <div class="demo">
        <bp-prose>
          <h3>Getting started</h3>
          <p>Blueprint UI ships standalone, signal-based components.</p>
          <ul>
            <li>Token-driven styling</li>
            <li>Accessible by default</li>
          </ul>
        </bp-prose>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Component</th><th>Selector</th><th>Key inputs</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td>Text</td><td><code>bp-text</code></td><td><code>size, weight, color, truncate</code></td><td>Body text.</td></tr>
          <tr><td>Heading</td><td><code>bp-heading</code></td><td><code>level, size</code></td><td>Semantic heading (role/aria-level).</td></tr>
          <tr><td>Link</td><td><code>a[bpLink]</code></td><td><code>variant, color</code></td><td>Styled anchor directive.</td></tr>
          <tr><td>Link Overlay</td><td><code>a[bpLinkOverlay]</code></td><td>—</td><td>Stretched click target.</td></tr>
          <tr><td>Code</td><td><code>bp-code</code></td><td>—</td><td>Inline code.</td></tr>
          <tr><td>Kbd</td><td><code>bp-kbd</code></td><td>—</td><td>Keyboard key.</td></tr>
          <tr><td>Em</td><td><code>bp-em</code></td><td>—</td><td>Italic emphasis.</td></tr>
          <tr><td>Mark</td><td><code>bp-mark</code></td><td>—</td><td>Highlighted span.</td></tr>
          <tr><td>Highlight</td><td><code>bp-highlight</code></td><td><code>text, query</code></td><td>Highlights matches.</td></tr>
          <tr><td>Blockquote</td><td><code>bp-blockquote</code></td><td>—</td><td>Block quotation.</td></tr>
          <tr><td>List / Item</td><td><code>bp-list</code> / <code>bp-list-item</code></td><td><code>ordered, marker</code></td><td>Ordered/unordered list.</td></tr>
          <tr><td>Prose</td><td><code>bp-prose</code></td><td>—</td><td>Long-form content wrapper.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <bp-list>
        <bp-list-item><code>bp-heading</code> exposes <code>role="heading"</code> with <code>aria-level</code> so screen readers announce the correct level regardless of visual size.</bp-list-item>
        <bp-list-item><code>bp-list</code> / <code>bp-list-item</code> use <code>role="list"</code> / <code>role="listitem"</code>.</bp-list-item>
        <bp-list-item><code>bpLink</code> keeps native anchor semantics, focus and keyboard activation.</bp-list-item>
        <bp-list-item>Color choices reference semantic tokens, preserving contrast across light, dark and high-contrast themes.</bp-list-item>
      </bp-list>
    </article>
  `,
})
export class TypographyComponentsPage {}

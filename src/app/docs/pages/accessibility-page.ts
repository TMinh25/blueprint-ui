import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-accessibility-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="docs-page bp-prose">
      <h1>Accessibility</h1>
      <p class="lead">Accessibility is a first-class feature in Blueprint UI, not an afterthought.</p>

      <h2>What we guarantee</h2>
      <ul>
        <li>Semantic, native HTML wherever possible (buttons are <code>&lt;button&gt;</code>, inputs are native controls).</li>
        <li>Visible focus indicators via <code>:focus-visible</code>, meeting WCAG 2.4.7.</li>
        <li>Full keyboard operation for every interactive component.</li>
        <li>Correct ARIA roles, states and relationships.</li>
        <li>Color contrast targeting WCAG AA, plus a dedicated high-contrast theme.</li>
        <li>Respect for <code>prefers-reduced-motion</code> in all animations.</li>
      </ul>

      <h2>Keyboard support highlights</h2>
      <ul>
        <li><strong>Tabs</strong> — Arrow keys, Home and End move between tabs (roving tabindex).</li>
        <li><strong>Dialog / Drawer</strong> — focus is trapped; Esc and backdrop click close.</li>
        <li><strong>Menu / Popover</strong> — Esc and outside click dismiss; triggers expose <code>aria-expanded</code>.</li>
        <li><strong>Accordion</strong> — triggers use <code>aria-expanded</code> / <code>aria-controls</code>.</li>
      </ul>

      <h2>High-contrast theme</h2>
      <p>Set <code>data-bp-theme="hc"</code> (or cycle to it with the theme toggle) for a maximum-contrast palette with solid borders and no soft surfaces.</p>

      <h2>Testing your app</h2>
      <p>We recommend automated checks with <code>axe-core</code> plus manual keyboard and screen-reader passes. Components are designed to pass these by default.</p>
    </article>
  `,
})
export class AccessibilityPage {}

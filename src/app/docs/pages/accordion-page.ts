import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Accordion, AccordionItem } from '@blueprint-ui/core';

@Component({
  selector: 'app-accordion-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Accordion, AccordionItem],
  template: `
    <article class="docs-page bp-prose">
      <h1>Accordion</h1>
      <p class="lead">Stacked disclosure panels. Single-open by default, or allow multiple.</p>

      <h2>Single (default)</h2>
      <div class="demo demo--col">
        <bp-accordion style="width:100%">
          <bp-accordion-item header="What is Blueprint UI?">An Angular-first design system and component library.</bp-accordion-item>
          <bp-accordion-item header="Is it accessible?">Yes — WCAG AA, keyboard support and ARIA are built in.</bp-accordion-item>
          <bp-accordion-item header="Does it support SSR?">Yes, the theme engine and components are SSR-safe.</bp-accordion-item>
        </bp-accordion>
      </div>

      <h2>Multiple</h2>
      <div class="demo demo--col">
        <bp-accordion [multiple]="true" style="width:100%">
          <bp-accordion-item header="Section A">Can be open at the same time as B.</bp-accordion-item>
          <bp-accordion-item header="Section B">Independent open state.</bp-accordion-item>
        </bp-accordion>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Component</th><th>Input</th><th>Type</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>bp-accordion</code></td><td><code>multiple</code></td><td><code class="t">boolean</code></td><td>Allow several panels open at once.</td></tr>
          <tr><td><code>bp-accordion-item</code></td><td><code>header</code></td><td><code class="t">string</code></td><td>Trigger label.</td></tr>
        </tbody>
      </table>

      <h2>Accessibility</h2>
      <p>Triggers expose <code>aria-expanded</code> / <code>aria-controls</code>; panels use <code>role="region"</code> linked back to their trigger.</p>
    </article>
  `,
})
export class AccordionPage {}

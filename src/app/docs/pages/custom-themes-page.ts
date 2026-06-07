import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-custom-themes-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <article class="docs-page bp-prose">
      <h1>Custom Themes</h1>
      <p class="lead">Override design tokens to match your brand — globally or per section.</p>

      <h2>Global override</h2>
      <p>Set tokens on <code>:root</code> after importing the Blueprint stylesheet:</p>
      <pre class="code"><code>:root &#123;
  --bp-primary: #7c3aed;
  --bp-primary-hover: #6d28d9;
  --bp-radius-md: 12px;
  --bp-font-sans: 'Plus Jakarta Sans', sans-serif;
&#125;</code></pre>

      <h2>Scoped theme</h2>
      <p>Because tokens are CSS variables, you can re-theme any subtree by setting them on a wrapper element:</p>
      <pre class="code"><code>&lt;section style="--bp-primary: #059669"&gt;
  &lt;bp-button&gt;Now green&lt;/bp-button&gt;
&lt;/section&gt;</code></pre>

      <h2>Generate a theme visually</h2>
      <p>Use the <a routerLink="/docs/theming/builder">Theme Builder</a> to pick a brand color, radius and spacing, preview live, and copy a ready-to-paste theme object or CSS block.</p>

      <h2>Custom dark values</h2>
      <p>Target the dark selector to fine-tune dark mode independently:</p>
      <pre class="code"><code>[data-bp-theme='dark'] &#123;
  --bp-background: #0a0a0a;
  --bp-surface: #141414;
&#125;</code></pre>
    </article>
  `,
})
export class CustomThemesPage {}

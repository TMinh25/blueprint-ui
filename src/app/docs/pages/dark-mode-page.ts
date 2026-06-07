import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-dark-mode-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="docs-page bp-prose">
      <h1>Dark Mode</h1>
      <p class="lead">Light, dark and high-contrast themes ship out of the box and switch at runtime with no flash.</p>

      <h2>How it works</h2>
      <p>The active theme is set via a <code>data-bp-theme</code> attribute on <code>&lt;html&gt;</code> (<code>light</code>, <code>dark</code> or <code>hc</code>). Each value remaps the <code>--bp-*</code> custom properties, so every component updates instantly.</p>

      <h2>Switching themes</h2>
      <pre class="code"><code>theme = inject(ThemeService);

this.theme.setMode('dark');   // explicit
this.theme.setMode('system'); // follow the OS
this.theme.toggle();          // cycle light → dark → hc</code></pre>

      <h2>Reading the current theme</h2>
      <pre class="code"><code>this.theme.resolved();  // 'light' | 'dark' | 'hc'
this.theme.isDark();    // boolean signal</code></pre>

      <h2>Avoiding a flash on SSR</h2>
      <p>Set a default on the server-rendered markup so tokens resolve before hydration:</p>
      <pre class="code"><code>&lt;html lang="en" data-bp-theme="light"&gt;</code></pre>
      <p>The user's saved preference is restored in the browser via <code>localStorage</code>; the service is fully SSR-safe and never touches <code>window</code> on the server.</p>
    </article>
  `,
})
export class DarkModePage {}

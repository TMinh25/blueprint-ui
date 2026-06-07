import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-installation-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <article class="docs-page bp-prose">
      <h1>Installation</h1>
      <p class="lead">Add Blueprint UI to any Angular 20+ application in a couple of steps.</p>

      <h2>1. Install the package</h2>
      <pre class="code"><code>npm install &#64;blueprint-ui/core &#64;angular/cdk
# or
yarn add &#64;blueprint-ui/core &#64;angular/cdk</code></pre>
      <p>
        <code>&#64;angular/cdk</code> is a peer dependency — it powers the overlay
        components (Dialog, Drawer, Menu, Popover, Tooltip, Toast).
      </p>

      <h2>2. Import the global stylesheet</h2>
      <p>Add the Blueprint stylesheet once (it ships the design tokens, resets and form styles), plus the CDK overlay styles:</p>
      <pre class="code"><code>// styles.scss
&#64;use '&#64;angular/cdk/overlay-prebuilt.css';
&#64;use '&#64;blueprint-ui/core/styles/blueprint';</code></pre>

      <h2>3. Set the theme attribute</h2>
      <p>Add a default theme to your root <code>&lt;html&gt;</code> so tokens resolve before hydration:</p>
      <pre class="code"><code>&lt;html lang="en" data-bp-theme="light"&gt;</code></pre>

      <h2>4. Use a component</h2>
      <pre class="code"><code>import &#123; Component &#125; from '&#64;angular/core';
import &#123; Button &#125; from '&#64;blueprint-ui/core';

&#64;Component(&#123;
  selector: 'app-demo',
  imports: [Button],
  template: '&lt;bp-button&gt;Hello&lt;/bp-button&gt;',
&#125;)
export class Demo &#123;&#125;</code></pre>

      <p>All components are standalone — import only what you use. Next: <a routerLink="/docs/getting-started/quick-start">Quick Start</a>.</p>
    </article>
  `,
})
export class InstallationPage {}

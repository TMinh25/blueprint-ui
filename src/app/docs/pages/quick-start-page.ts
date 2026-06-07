import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button, Card, BpInput } from '@blueprint-ui/core';

@Component({
  selector: 'app-quick-start-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Button, Card, BpInput],
  template: `
    <article class="docs-page bp-prose">
      <h1>Quick Start</h1>
      <p class="lead">Build your first Blueprint UI screen in a few minutes.</p>

      <h2>A simple login card</h2>
      <pre class="code"><code>import &#123; Component &#125; from '&#64;angular/core';
import &#123; Card, Button, BpInput &#125; from '&#64;blueprint-ui/core';

&#64;Component(&#123;
  selector: 'app-login',
  imports: [Card, Button, BpInput],
  template: \`
    &lt;bp-card variant="elevated"&gt;
      &lt;div bpCardHeader&gt;Sign in&lt;/div&gt;
      &lt;input bpInput placeholder="Email" /&gt;
      &lt;div bpCardFooter&gt;&lt;bp-button full&gt;Continue&lt;/bp-button&gt;&lt;/div&gt;
    &lt;/bp-card&gt;
  \`,
&#125;)
export class Login &#123;&#125;</code></pre>

      <h2>Result</h2>
      <div class="demo">
        <bp-card variant="elevated" style="max-width:320px;width:100%">
          <div bpCardHeader>Sign in</div>
          <input bpInput placeholder="Email" style="margin-bottom:12px" />
          <input bpInput type="password" placeholder="Password" />
          <div bpCardFooter><bp-button full>Continue</bp-button></div>
        </bp-card>
      </div>

      <h2>Toggling the theme</h2>
      <p>Inject <code>ThemeService</code> anywhere to switch theme at runtime:</p>
      <pre class="code"><code>theme = inject(ThemeService);
// ...
this.theme.setMode('dark');   // 'light' | 'dark' | 'hc' | 'system'
this.theme.toggle();          // cycles light → dark → high-contrast</code></pre>

      <p>Continue to <a routerLink="/docs/getting-started/angular-integration">Angular Integration</a> for forms and SSR notes.</p>
    </article>
  `,
})
export class QuickStartPage {}

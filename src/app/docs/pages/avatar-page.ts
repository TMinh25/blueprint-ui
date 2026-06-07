import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Avatar } from '@blueprint-ui/core';

@Component({
  selector: 'app-avatar-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Avatar],
  template: `
    <article class="docs-page bp-prose">
      <h1>Avatar</h1>
      <p class="lead">Represents a user with an image, falling back to initials.</p>

      <h2>Sizes</h2>
      <div class="demo">
        <bp-avatar name="Ada Lovelace" size="sm" />
        <bp-avatar name="Ada Lovelace" size="md" />
        <bp-avatar name="Ada Lovelace" size="lg" />
        <bp-avatar name="Ada Lovelace" size="xl" />
      </div>

      <h2>Initials fallback &amp; shape</h2>
      <div class="demo">
        <bp-avatar name="Grace Hopper" />
        <bp-avatar name="Linus" />
        <bp-avatar name="Square User" [square]="true" />
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>name</code></td><td><code class="t">string</code></td><td><code>''</code></td><td>Used for the alt text and initials.</td></tr>
          <tr><td><code>src</code></td><td><code class="t">string</code></td><td><code>''</code></td><td>Image URL; initials show if it fails.</td></tr>
          <tr><td><code>size</code></td><td><code class="t">'sm' | 'md' | 'lg' | 'xl'</code></td><td><code>'md'</code></td><td>Avatar size.</td></tr>
          <tr><td><code>square</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Rounded-square instead of circle.</td></tr>
        </tbody>
      </table>
    </article>
  `,
})
export class AvatarPage {}

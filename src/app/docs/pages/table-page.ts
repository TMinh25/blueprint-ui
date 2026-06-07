import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BpTable, Badge } from '@blueprint-ui/core';

@Component({
  selector: 'app-table-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BpTable, Badge],
  template: `
    <article class="docs-page bp-prose">
      <h1>Table</h1>
      <p class="lead">Styles a native <code>&lt;table&gt;</code>, keeping full semantics and accessibility.</p>

      <h2>Striped &amp; hoverable</h2>
      <div class="demo">
        <table bpTable striped hover style="width:100%">
          <thead>
            <tr><th>Name</th><th>Role</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr><td>Ada Lovelace</td><td>Admin</td><td><bp-badge color="success">Active</bp-badge></td></tr>
            <tr><td>Grace Hopper</td><td>Editor</td><td><bp-badge color="success">Active</bp-badge></td></tr>
            <tr><td>Alan Turing</td><td>Viewer</td><td><bp-badge color="warning">Pending</bp-badge></td></tr>
          </tbody>
        </table>
      </div>

      <h2>API Reference</h2>
      <table class="api-table">
        <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>striped</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Zebra rows.</td></tr>
          <tr><td><code>hover</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Highlight row on hover.</td></tr>
          <tr><td><code>compact</code></td><td><code class="t">boolean</code></td><td><code>false</code></td><td>Tighter padding.</td></tr>
        </tbody>
      </table>
    </article>
  `,
})
export class TablePage {}

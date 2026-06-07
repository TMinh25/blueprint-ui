import { Component, ChangeDetectionStrategy, input, booleanAttribute } from '@angular/core';

/**
 * Blueprint UI Breadcrumb — hierarchical navigation trail.
 *
 * @example
 * <bp-breadcrumb>
 *   <bp-breadcrumb-item><a href="/">Home</a></bp-breadcrumb-item>
 *   <bp-breadcrumb-item><a href="/docs">Docs</a></bp-breadcrumb-item>
 *   <bp-breadcrumb-item current>Button</bp-breadcrumb-item>
 * </bp-breadcrumb>
 */
@Component({
  selector: 'bp-breadcrumb',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Breadcrumb">
      <ol class="bp-breadcrumb"><ng-content /></ol>
    </nav>
  `,
  styleUrl: './breadcrumb.scss',
})
export class Breadcrumb {}

@Component({
  selector: 'bp-breadcrumb-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'bp-breadcrumb__item',
    role: 'listitem',
    '[attr.aria-current]': "current() ? 'page' : null",
    '[class.bp-breadcrumb__item--current]': 'current()',
  },
})
export class BreadcrumbItem {
  readonly current = input(false, { transform: booleanAttribute });
}

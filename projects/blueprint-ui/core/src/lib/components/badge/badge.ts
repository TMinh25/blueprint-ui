import { Component, ChangeDetectionStrategy, input, computed, booleanAttribute } from '@angular/core';

export type BpBadgeColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type BpBadgeVariant = 'solid' | 'subtle' | 'outline';

/**
 * Blueprint UI Badge — compact status / label indicator.
 *
 * @example
 * <bp-badge color="success" variant="subtle">Active</bp-badge>
 */
@Component({
  selector: 'bp-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    '[class]': 'classes()',
  },
  styleUrl: './badge.scss',
})
export class Badge {
  readonly color = input<BpBadgeColor>('primary');
  readonly variant = input<BpBadgeVariant>('subtle');
  readonly pill = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() => ({
    'bp-badge': true,
    [`bp-badge--${this.color()}`]: true,
    [`bp-badge--${this.variant()}`]: true,
    'bp-badge--pill': this.pill(),
  }));
}

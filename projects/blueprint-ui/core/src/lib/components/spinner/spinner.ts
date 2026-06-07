import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';

export type BpSpinnerSize = 'sm' | 'md' | 'lg';

/**
 * Blueprint UI Spinner — an indeterminate loading indicator.
 *
 * @example
 * <bp-spinner size="lg" label="Loading dashboard" />
 */
@Component({
  selector: 'bp-spinner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="bp-spinner"
      [class]="'bp-spinner--' + size()"
      role="status"
      [attr.aria-label]="label()"
    ></span>
  `,
  styleUrl: './spinner.scss',
})
export class Spinner {
  readonly size = input<BpSpinnerSize>('md');
  readonly label = input<string>('Loading');
  protected readonly _ = computed(() => this.size());
}

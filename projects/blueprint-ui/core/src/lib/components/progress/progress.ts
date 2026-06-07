import {
  Component,
  ChangeDetectionStrategy,
  input,
  computed,
  booleanAttribute,
} from '@angular/core';

export type BpProgressColor = 'primary' | 'success' | 'warning' | 'danger';

/**
 * Blueprint UI Progress — a determinate or indeterminate progress bar.
 *
 * @example
 * <bp-progress [value]="65" color="success" />
 * <bp-progress indeterminate />
 */
@Component({
  selector: 'bp-progress',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="bp-progress"
      [class.bp-progress--indeterminate]="indeterminate()"
      role="progressbar"
      [attr.aria-valuemin]="indeterminate() ? null : 0"
      [attr.aria-valuemax]="indeterminate() ? null : 100"
      [attr.aria-valuenow]="indeterminate() ? null : clamped()"
    >
      <div class="bp-progress__bar" [class]="'bp-progress--' + color()" [style.width.%]="indeterminate() ? null : clamped()"></div>
    </div>
  `,
  styleUrl: './progress.scss',
})
export class Progress {
  readonly value = input<number>(0);
  readonly color = input<BpProgressColor>('primary');
  readonly indeterminate = input(false, { transform: booleanAttribute });

  protected readonly clamped = computed(() => Math.min(100, Math.max(0, this.value())));
}

import { Directive, computed, input, booleanAttribute } from '@angular/core';
import { BpInputSize } from '../input/input';

/**
 * Blueprint UI Select — styles a native `<select>` (with a custom chevron),
 * so it stays fully accessible and forms-compatible.
 *
 * @example
 * <select bpSelect [(ngModel)]="country">
 *   <option value="vn">Vietnam</option>
 * </select>
 */
@Directive({
  selector: 'select[bpSelect]',
  host: {
    class: 'bp-input bp-select',
    '[class]': 'classes()',
    '[attr.aria-invalid]': 'invalid() ? "true" : null',
  },
})
export class BpSelect {
  readonly bpSize = input<BpInputSize>('md');
  readonly invalid = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() => ({
    'bp-input': true,
    'bp-select': true,
    [`bp-input--${this.bpSize()}`]: true,
    'bp-input--invalid': this.invalid(),
  }));
}

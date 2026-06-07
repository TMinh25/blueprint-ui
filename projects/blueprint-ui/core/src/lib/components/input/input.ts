import { Directive, computed, input, booleanAttribute } from '@angular/core';

export type BpInputSize = 'sm' | 'md' | 'lg';

/**
 * Blueprint UI Input — an attribute directive applied to native form controls,
 * so it works with template-driven and reactive forms without a custom
 * ControlValueAccessor.
 *
 * @example
 * <input bpInput placeholder="Email" />
 * <textarea bpInput bpSize="lg" [invalid]="form.invalid"></textarea>
 */
@Directive({
  selector: 'input[bpInput], textarea[bpInput], select[bpInput]',
  host: {
    class: 'bp-input',
    '[class]': 'classes()',
    '[attr.aria-invalid]': 'invalid() ? "true" : null',
  },
})
export class BpInput {
  readonly bpSize = input<BpInputSize>('md');
  readonly invalid = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() => ({
    [`bp-input--${this.bpSize()}`]: true,
    'bp-input--invalid': this.invalid(),
  }));
}

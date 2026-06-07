import {
  Component,
  ChangeDetectionStrategy,
  forwardRef,
  input,
  output,
  signal,
  computed,
  booleanAttribute,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/**
 * Blueprint UI Switch — an on/off toggle (`role="switch"`).
 *
 * @example
 * <bp-switch [(ngModel)]="notifications">Enable notifications</bp-switch>
 */
@Component({
  selector: 'bp-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="bp-switch" [class.bp-switch--disabled]="isDisabled()">
      <button
        type="button"
        role="switch"
        class="bp-switch__track"
        [attr.aria-checked]="checked()"
        [disabled]="isDisabled()"
        (click)="toggle()"
        (blur)="onTouched()"
      >
        <span class="bp-switch__thumb" aria-hidden="true"></span>
      </button>
      <span class="bp-switch__label"><ng-content /></span>
    </label>
  `,
  styleUrl: './switch.scss',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => Switch), multi: true }],
})
export class Switch implements ControlValueAccessor {
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly checkedChange = output<boolean>();

  protected readonly checked = signal(false);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (v: boolean) => void = () => {};
  protected onTouched: () => void = () => {};

  protected toggle(): void {
    if (this.isDisabled()) return;
    const value = !this.checked();
    this.checked.set(value);
    this.onChange(value);
    this.checkedChange.emit(value);
  }

  writeValue(value: boolean): void {
    this.checked.set(!!value);
  }
  registerOnChange(fn: (v: boolean) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}

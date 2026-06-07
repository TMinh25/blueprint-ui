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

let nextId = 0;

/**
 * Blueprint UI Checkbox — works with reactive & template-driven forms.
 *
 * @example
 * <bp-checkbox [(ngModel)]="agree">I agree</bp-checkbox>
 */
@Component({
  selector: 'bp-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="bp-checkbox" [class.bp-checkbox--disabled]="isDisabled()">
      <input
        type="checkbox"
        class="bp-checkbox__input"
        [id]="id"
        [checked]="checked()"
        [disabled]="isDisabled()"
        [attr.aria-checked]="checked()"
        (change)="toggle($event)"
        (blur)="onTouched()"
      />
      <span class="bp-checkbox__box" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 8.5L6.5 12L13 4" />
        </svg>
      </span>
      <span class="bp-checkbox__label"><ng-content /></span>
    </label>
  `,
  styleUrl: './checkbox.scss',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => Checkbox), multi: true },
  ],
})
export class Checkbox implements ControlValueAccessor {
  readonly id = `bp-checkbox-${nextId++}`;
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly checkedChange = output<boolean>();

  protected readonly checked = signal(false);
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (v: boolean) => void = () => {};
  protected onTouched: () => void = () => {};

  protected toggle(event: Event): void {
    const value = (event.target as HTMLInputElement).checked;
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

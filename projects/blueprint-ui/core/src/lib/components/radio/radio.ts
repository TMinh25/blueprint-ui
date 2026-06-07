import {
  Component,
  ChangeDetectionStrategy,
  forwardRef,
  inject,
  input,
  signal,
  computed,
  booleanAttribute,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let groupId = 0;

/**
 * Radio group — owns the selected value and integrates with forms.
 *
 * @example
 * <bp-radio-group [(ngModel)]="plan">
 *   <bp-radio value="free">Free</bp-radio>
 *   <bp-radio value="pro">Pro</bp-radio>
 * </bp-radio-group>
 */
@Component({
  selector: 'bp-radio-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div role="radiogroup" class="bp-radio-group"><ng-content /></div>',
  styles: [
    `.bp-radio-group { display: flex; flex-direction: column; gap: var(--bp-space-2); }`,
  ],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => RadioGroup), multi: true },
  ],
})
export class RadioGroup implements ControlValueAccessor {
  readonly name = input(`bp-radio-group-${groupId++}`);
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly value = signal<unknown>(null);
  private readonly cvaDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (v: unknown) => void = () => {};
  onTouched: () => void = () => {};

  select(value: unknown): void {
    if (this.isDisabled()) return;
    this.value.set(value);
    this.onChange(value);
  }

  writeValue(value: unknown): void {
    this.value.set(value);
  }
  registerOnChange(fn: (v: unknown) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}

/** A single radio option. Must be used inside `<bp-radio-group>`. */
@Component({
  selector: 'bp-radio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="bp-radio" [class.bp-radio--disabled]="disabledState()">
      <input
        type="radio"
        class="bp-radio__input"
        [name]="group.name()"
        [checked]="checked()"
        [disabled]="disabledState()"
        (change)="select()"
        (blur)="group.onTouched()"
      />
      <span class="bp-radio__dot" aria-hidden="true"></span>
      <span class="bp-radio__label"><ng-content /></span>
    </label>
  `,
  styleUrl: './radio.scss',
})
export class Radio {
  protected readonly group = inject(RadioGroup);
  readonly value = input.required<unknown>();
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly checked = computed(() => this.group.value() === this.value());
  protected readonly disabledState = computed(() => this.disabled() || this.group.isDisabled());

  protected select(): void {
    this.group.select(this.value());
  }
}

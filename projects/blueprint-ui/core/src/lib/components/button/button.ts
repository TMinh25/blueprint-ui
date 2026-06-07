import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
  computed,
  booleanAttribute,
} from '@angular/core';

export type BpButtonVariant = 'solid' | 'outline' | 'ghost' | 'link';
export type BpButtonColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type BpButtonSize = 'sm' | 'md' | 'lg';
export type BpButtonType = 'button' | 'submit' | 'reset';

/**
 * Blueprint UI Button.
 *
 * Renders a native `<button>` so semantics, keyboard activation and form
 * submission work for free. Use `[bpButton]` host classes via the `bp-button`
 * selector.
 *
 * @example
 * <bp-button color="primary" (click)="save()">Save</bp-button>
 * <bp-button variant="outline" size="sm" [loading]="saving()">Saving…</bp-button>
 */
@Component({
  selector: 'bp-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      class="bp-btn"
      [class]="classes()"
      [type]="type()"
      [disabled]="disabled() || loading()"
      [attr.aria-busy]="loading() ? 'true' : null"
      (click)="onClick($event)"
    >
      @if (loading()) {
        <span class="bp-btn__spinner" aria-hidden="true"></span>
      }
      <span class="bp-btn__label"><ng-content /></span>
    </button>
  `,
  styleUrl: './button.scss',
})
export class Button {
  readonly variant = input<BpButtonVariant>('solid');
  readonly color = input<BpButtonColor>('primary');
  readonly size = input<BpButtonSize>('md');
  readonly type = input<BpButtonType>('button');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly full = input(false, { transform: booleanAttribute });
  readonly rounded = input(false, { transform: booleanAttribute });
  readonly elevated = input(false, { transform: booleanAttribute });

  readonly pressed = output<MouseEvent>();

  protected readonly classes = computed(() => ({
    [`bp-btn--${this.variant()}`]: true,
    [`bp-btn--${this.color()}`]: true,
    [`bp-btn--${this.size()}`]: true,
    'bp-btn--full': this.full(),
    'bp-btn--rounded': this.rounded(),
    'bp-btn--elevated': this.elevated(),
    'bp-btn--loading': this.loading(),
  }));

  protected onClick(event: MouseEvent): void {
    if (this.disabled() || this.loading()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    this.pressed.emit(event);
  }
}

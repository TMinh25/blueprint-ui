import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
  computed,
  booleanAttribute,
} from '@angular/core';

export type BpAlertStatus = 'info' | 'success' | 'warning' | 'danger';

const ICONS: Record<BpAlertStatus, string> = {
  info: 'M12 16v-4M12 8h.01',
  success: 'M20 6L9 17l-5-5',
  warning: 'M12 9v4M12 17h.01',
  danger: 'M15 9l-6 6M9 9l6 6',
};

/**
 * Blueprint UI Alert — contextual feedback message.
 *
 * @example
 * <bp-alert status="success" title="Saved">Your changes are live.</bp-alert>
 */
@Component({
  selector: 'bp-alert',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bp-alert" [class]="'bp-alert--' + status()" [attr.role]="role()">
      <span class="bp-alert__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path [attr.d]="iconPath()" />
        </svg>
      </span>
      <div class="bp-alert__content">
        @if (title()) {
          <p class="bp-alert__title">{{ title() }}</p>
        }
        <div class="bp-alert__body"><ng-content /></div>
      </div>
      @if (dismissible()) {
        <button type="button" class="bp-alert__close" aria-label="Dismiss" (click)="dismissed.emit()">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      }
    </div>
  `,
  styleUrl: './alert.scss',
})
export class Alert {
  readonly status = input<BpAlertStatus>('info');
  readonly title = input<string>('');
  readonly dismissible = input(false, { transform: booleanAttribute });
  readonly dismissed = output<void>();

  protected readonly iconPath = computed(() => ICONS[this.status()]);
  protected readonly role = computed(() =>
    this.status() === 'danger' || this.status() === 'warning' ? 'alert' : 'status',
  );
}

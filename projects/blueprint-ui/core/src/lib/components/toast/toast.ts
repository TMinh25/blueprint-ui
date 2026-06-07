import {
  Component,
  ChangeDetectionStrategy,
  Injectable,
  inject,
  signal,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Alert, BpAlertStatus } from '../alert/alert';

export interface ToastOptions {
  status?: BpAlertStatus;
  title?: string;
  /** Auto-dismiss after ms. Use 0 to keep until dismissed. Default 4000. */
  duration?: number;
}

interface ToastItem {
  id: number;
  message: string;
  status: BpAlertStatus;
  title?: string;
}

let toastId = 0;

/**
 * Container rendered once in a CDK overlay; reads live toasts from the service.
 * Not used directly — created by {@link ToastService}.
 */
@Component({
  selector: 'bp-toast-container',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Alert],
  template: `
    <div class="bp-toast-stack" aria-live="polite" aria-atomic="false">
      @for (t of service.toasts(); track t.id) {
        <bp-alert
          class="bp-toast"
          [status]="t.status"
          [title]="t.title ?? ''"
          [dismissible]="true"
          (dismissed)="service.dismiss(t.id)"
        >
          {{ t.message }}
        </bp-alert>
      }
    </div>
  `,
  styles: [
    `
      .bp-toast-stack {
        display: flex;
        flex-direction: column;
        gap: var(--bp-space-2);
        width: 360px;
        max-width: calc(100vw - var(--bp-space-6));
      }
      .bp-toast {
        box-shadow: var(--bp-shadow-lg);
        border-radius: var(--bp-radius-md);
        animation: bp-toast-in 0.18s ease-out;
      }
      .bp-toast ::ng-deep .bp-alert {
        background: var(--bp-surface-raised);
        border-color: var(--bp-border);
      }
      @keyframes bp-toast-in {
        from {
          opacity: 0;
          transform: translateY(-8px);
        }
      }
    `,
  ],
})
export class ToastContainer {
  protected readonly service = inject(ToastService);
}

/**
 * Blueprint UI Toast service — fire transient notifications from anywhere.
 *
 * @example
 * const toast = inject(ToastService);
 * toast.success('Saved!', { title: 'Done' });
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly overlay = inject(Overlay);
  private overlayRef?: OverlayRef;
  readonly toasts = signal<ToastItem[]>([]);

  show(message: string, options: ToastOptions = {}): number {
    this.ensureOverlay();
    const id = toastId++;
    const item: ToastItem = {
      id,
      message,
      status: options.status ?? 'info',
      title: options.title,
    };
    this.toasts.update((list) => [...list, item]);

    const duration = options.duration ?? 4000;
    if (duration > 0) {
      setTimeout(() => this.dismiss(id), duration);
    }
    return id;
  }

  success(message: string, options: ToastOptions = {}): number {
    return this.show(message, { ...options, status: 'success' });
  }
  error(message: string, options: ToastOptions = {}): number {
    return this.show(message, { ...options, status: 'danger' });
  }
  warning(message: string, options: ToastOptions = {}): number {
    return this.show(message, { ...options, status: 'warning' });
  }

  dismiss(id: number): void {
    this.toasts.update((list) => list.filter((t) => t.id !== id));
  }

  private ensureOverlay(): void {
    if (this.overlayRef) return;
    const positionStrategy = this.overlay
      .position()
      .global()
      .top('var(--bp-space-4)')
      .right('var(--bp-space-4)');
    this.overlayRef = this.overlay.create({ positionStrategy });
    this.overlayRef.attach(new ComponentPortal(ToastContainer));
  }
}

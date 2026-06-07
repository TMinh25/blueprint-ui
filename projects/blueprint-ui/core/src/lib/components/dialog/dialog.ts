import {
  Component,
  ChangeDetectionStrategy,
  inject,
  model,
  input,
  output,
  effect,
  viewChild,
  TemplateRef,
  ViewContainerRef,
  OnDestroy,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { A11yModule } from '@angular/cdk/a11y';

export type BpDialogSize = 'sm' | 'md' | 'lg';

/**
 * Blueprint UI Dialog — accessible modal built on the CDK Overlay.
 *
 * Focus is trapped while open, Escape and backdrop clicks close it.
 *
 * @example
 * <bp-button (click)="open.set(true)">Open</bp-button>
 * <bp-dialog [(open)]="open" title="Confirm">
 *   Are you sure?
 *   <div bpDialogFooter>
 *     <bp-button variant="ghost" (click)="open.set(false)">Cancel</bp-button>
 *     <bp-button color="danger" (click)="open.set(false)">Delete</bp-button>
 *   </div>
 * </bp-dialog>
 */
@Component({
  selector: 'bp-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [A11yModule],
  template: `
    <ng-template #panel>
      <div
        class="bp-dialog"
        [class]="'bp-dialog--' + size()"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
        cdkTrapFocus
        cdkTrapFocusAutoCapture
      >
        @if (title()) {
          <header class="bp-dialog__header">
            <h2 class="bp-dialog__title">{{ title() }}</h2>
            <button type="button" class="bp-dialog__close" aria-label="Close dialog" (click)="close()">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </header>
        }
        <div class="bp-dialog__body"><ng-content /></div>
        <footer class="bp-dialog__footer"><ng-content select="[bpDialogFooter]" /></footer>
      </div>
    </ng-template>
  `,
  styleUrl: './dialog.scss',
})
export class Dialog implements OnDestroy {
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef?: OverlayRef;

  readonly open = model<boolean>(false);
  readonly title = input<string>('');
  readonly size = input<BpDialogSize>('md');
  readonly closed = output<void>();

  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');

  constructor() {
    effect(() => {
      if (this.open()) {
        this.attach();
      } else {
        this.detach();
      }
    });
  }

  close(): void {
    this.open.set(false);
  }

  private attach(): void {
    if (this.overlayRef?.hasAttached()) return;
    this.overlayRef ??= this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'bp-dialog-backdrop',
      scrollStrategy: this.overlay.scrollStrategies.block(),
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.close());
    this.overlayRef.keydownEvents().subscribe((e) => {
      if (e.key === 'Escape') this.close();
    });
    this.overlayRef.attach(new TemplatePortal(this.panel(), this.vcr));
  }

  private detach(): void {
    if (this.overlayRef?.hasAttached()) {
      this.overlayRef.detach();
      this.closed.emit();
    }
  }

  ngOnDestroy(): void {
    this.overlayRef?.dispose();
  }
}

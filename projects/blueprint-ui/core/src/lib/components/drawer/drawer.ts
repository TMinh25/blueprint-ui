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
import { Overlay, OverlayRef, GlobalPositionStrategy } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { A11yModule } from '@angular/cdk/a11y';

export type BpDrawerSide = 'left' | 'right' | 'top' | 'bottom';

/**
 * Blueprint UI Drawer — a panel that slides in from a screen edge.
 *
 * @example
 * <bp-button (click)="open.set(true)">Menu</bp-button>
 * <bp-drawer [(open)]="open" side="right" title="Settings">…</bp-drawer>
 */
@Component({
  selector: 'bp-drawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [A11yModule],
  template: `
    <ng-template #panel>
      <div
        class="bp-drawer"
        [class]="'bp-drawer--' + side()"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
        cdkTrapFocus
        cdkTrapFocusAutoCapture
      >
        @if (title()) {
          <header class="bp-drawer__header">
            <h2 class="bp-drawer__title">{{ title() }}</h2>
            <button type="button" class="bp-drawer__close" aria-label="Close" (click)="close()">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </header>
        }
        <div class="bp-drawer__body"><ng-content /></div>
      </div>
    </ng-template>
  `,
  styleUrl: './drawer.scss',
})
export class Drawer implements OnDestroy {
  private readonly overlay = inject(Overlay);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef?: OverlayRef;

  readonly open = model<boolean>(false);
  readonly side = input<BpDrawerSide>('right');
  readonly title = input<string>('');
  readonly closed = output<void>();

  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');

  constructor() {
    effect(() => (this.open() ? this.attach() : this.detach()));
  }

  close(): void {
    this.open.set(false);
  }

  private positionFor(side: BpDrawerSide): GlobalPositionStrategy {
    const pos = this.overlay.position().global();
    switch (side) {
      case 'left': return pos.left('0').top('0');
      case 'right': return pos.right('0').top('0');
      case 'top': return pos.top('0').left('0');
      case 'bottom': return pos.bottom('0').left('0');
    }
  }

  private attach(): void {
    if (this.overlayRef?.hasAttached()) return;
    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'bp-dialog-backdrop',
      scrollStrategy: this.overlay.scrollStrategies.block(),
      positionStrategy: this.positionFor(this.side()),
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

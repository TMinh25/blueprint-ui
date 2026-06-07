import {
  Component,
  ChangeDetectionStrategy,
  Directive,
  TemplateRef,
  viewChild,
  inject,
  input,
  signal,
  ElementRef,
  ViewContainerRef,
  OnDestroy,
  HostListener,
} from '@angular/core';
import {
  Overlay,
  OverlayRef,
  ConnectedPosition,
} from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';

export type BpPopoverPosition = 'top' | 'bottom' | 'left' | 'right';

/** Popover surface — provide rich content as children. */
@Component({
  selector: 'bp-popover',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #tpl>
      <div class="bp-popover" role="dialog"><ng-content /></div>
    </ng-template>
  `,
  styleUrl: './popover.scss',
})
export class Popover {
  readonly templateRef = viewChild.required<TemplateRef<unknown>>('tpl');
}

const POSITIONS: Record<BpPopoverPosition, ConnectedPosition> = {
  top: { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -8 },
  bottom: { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 8 },
  left: { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -8 },
  right: { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: 8 },
};

/**
 * Toggles a {@link Popover} anchored to the host on click.
 *
 * @example
 * <bp-button [bpPopoverTriggerFor]="pop">Open</bp-button>
 * <bp-popover #pop>…rich content…</bp-popover>
 */
@Directive({
  selector: '[bpPopoverTriggerFor]',
  host: {
    '[attr.aria-haspopup]': "'dialog'",
    '[attr.aria-expanded]': 'isOpen()',
  },
})
export class PopoverTrigger implements OnDestroy {
  private readonly overlay = inject(Overlay);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef?: OverlayRef;

  readonly popover = input.required<Popover>({ alias: 'bpPopoverTriggerFor' });
  readonly position = input<BpPopoverPosition>('bottom', { alias: 'popoverPosition' });
  readonly isOpen = signal(false);

  @HostListener('click')
  toggle(): void {
    this.isOpen() ? this.close() : this.open();
  }

  open(): void {
    if (this.isOpen()) return;
    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(this.host)
      .withPositions([POSITIONS[this.position()], POSITIONS.top, POSITIONS.bottom]);

    this.overlayRef = this.overlay.create({
      positionStrategy,
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });
    this.overlayRef.backdropClick().subscribe(() => this.close());
    this.overlayRef.keydownEvents().subscribe((e) => {
      if (e.key === 'Escape') this.close();
    });
    this.overlayRef.attach(new TemplatePortal(this.popover().templateRef(), this.vcr));
    this.isOpen.set(true);
  }

  close(): void {
    this.overlayRef?.detach();
    this.overlayRef?.dispose();
    this.overlayRef = undefined;
    this.isOpen.set(false);
  }

  ngOnDestroy(): void {
    this.close();
  }
}

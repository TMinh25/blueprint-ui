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
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';

/** Menu surface. Provide items as `<button bpMenuItem>` children. */
@Component({
  selector: 'bp-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #tpl>
      <div class="bp-menu" role="menu"><ng-content /></div>
    </ng-template>
  `,
  styleUrl: './menu.scss',
})
export class Menu {
  readonly templateRef = viewChild.required<TemplateRef<unknown>>('tpl');
}

/** Styles a button as a menu item. */
@Directive({
  selector: '[bpMenuItem]',
  host: { class: 'bp-menu__item', role: 'menuitem', type: 'button' },
})
export class MenuItem {}

/**
 * Opens a {@link Menu} anchored to the host element.
 *
 * @example
 * <bp-button [bpMenuTriggerFor]="menu">Actions</bp-button>
 * <bp-menu #menu>
 *   <button bpMenuItem (click)="edit()">Edit</button>
 *   <button bpMenuItem (click)="remove()">Delete</button>
 * </bp-menu>
 */
@Directive({
  selector: '[bpMenuTriggerFor]',
  host: {
    '[attr.aria-haspopup]': "'menu'",
    '[attr.aria-expanded]': 'isOpen()',
  },
})
export class MenuTrigger implements OnDestroy {
  private readonly overlay = inject(Overlay);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly vcr = inject(ViewContainerRef);
  private overlayRef?: OverlayRef;

  readonly menu = input.required<Menu>({ alias: 'bpMenuTriggerFor' });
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
      .withPositions([
        { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
        { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
      ]);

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
    this.overlayRef.attach(new TemplatePortal(this.menu().templateRef(), this.vcr));
    // Close after activating any item.
    this.overlayRef.overlayElement.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('.bp-menu__item')) this.close();
    });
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
